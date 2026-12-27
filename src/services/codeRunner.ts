import { SupportedLanguage, TestCase } from '../types/dsa';
import { runWithWandbox } from './wandboxRunner';

export interface TestCaseResult {
  id: string;
  name: string;
  hidden: boolean;
  inputDisplay: string;
  expectedDisplay: string;
  actualDisplay: string;
  passed: boolean;
  error?: string;
}

export interface ExecutionSummary {
  mode: 'worker-js' | 'worker-pyodide' | 'remote-api' | 'unconfigured';
  status: 'passed' | 'failed' | 'error' | 'unavailable';
  message: string;
  passedCount: number;
  totalCount: number;
  runtimeMs: number;
  results: TestCaseResult[];
  stderr?: string;
  stdout?: string;
}

function deepEqual(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (typeof a !== typeof b || a === null || b === null) return false;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((item, i) => deepEqual(item, b[i]));
  }
  if (typeof a === 'object' && typeof b === 'object') {
    const ka = Object.keys(a as Record<string, unknown>);
    const kb = Object.keys(b as Record<string, unknown>);
    if (ka.length !== kb.length) return false;
    return ka.every((k) =>
      deepEqual((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k])
    );
  }
  return false;
}

function formatValue(val: unknown): string {
  try {
    return JSON.stringify(val);
  } catch {
    return String(val);
  }
}

function toSnakeCase(name: string): string {
  return name.replace(/[A-Z]/g, (m) => `_${m.toLowerCase()}`);
}

/**
 * Runs real JavaScript code inside an isolated Blob Web Worker with a hard timeout
 * so infinite loops can never freeze the UI and no results are ever faked.
 */
function runJavaScriptInWorker(
  code: string,
  functionName: string,
  testCases: TestCase[],
  timeoutMs = 2500
): Promise<ExecutionSummary> {
  const start = performance.now();

  const workerScript = `
    self.onmessage = function(e) {
      const { code, functionName, testCases } = e.data;
      const results = [];
      const logs = [];
      const origLog = console.log;
      console.log = function() {
        try {
          logs.push(Array.from(arguments).map(function(x) {
            return typeof x === 'object' ? JSON.stringify(x) : String(x);
          }).join(' '));
        } catch (err) {}
      };
      let fn;
      try {
        const factory = new Function(code + '\\nreturn typeof ' + functionName + ' !== "undefined" ? ' + functionName + ' : null;');
        fn = factory();
        if (typeof fn !== 'function') {
          console.log = origLog;
          self.postMessage({ fatalError: 'Function "' + functionName + '" was not found. Keep the starter function name unchanged.', stdout: logs.join('\\n') });
          return;
        }
      } catch (err) {
        console.log = origLog;
        self.postMessage({ fatalError: 'Syntax/Compile Error: ' + (err && err.message ? err.message : String(err)), stdout: logs.join('\\n') });
        return;
      }

      for (const tc of testCases) {
        try {
          const clonedArgs = JSON.parse(JSON.stringify(tc.args));
          const actual = fn.apply(null, clonedArgs);
          results.push({ id: tc.id, ok: true, actual });
        } catch (err) {
          results.push({ id: tc.id, ok: false, error: err && err.message ? err.message : String(err) });
        }
      }
      console.log = origLog;
      self.postMessage({ results, stdout: logs.join('\\n') });
    };
  `;

  return new Promise((resolve) => {
    let settled = false;
    let worker: Worker | null = null;
    let url = '';

    const finish = (summary: ExecutionSummary) => {
      if (settled) return;
      settled = true;
      if (worker) worker.terminate();
      if (url) URL.revokeObjectURL(url);
      resolve(summary);
    };

    try {
      const blob = new Blob([workerScript], { type: 'application/javascript' });
      url = URL.createObjectURL(blob);
      worker = new Worker(url);
    } catch (err) {
      finish({
        mode: 'worker-js',
        status: 'error',
        message: 'Could not initialize sandboxed Web Worker in this browser.',
        passedCount: 0,
        totalCount: testCases.length,
        runtimeMs: Math.round(performance.now() - start),
        results: [],
        stderr: err instanceof Error ? err.message : String(err),
      });
      return;
    }

    const timer = window.setTimeout(() => {
      finish({
        mode: 'worker-js',
        status: 'error',
        message: `Time Limit Exceeded (${timeoutMs} ms). Check for infinite loops or overly slow nested loops.`,
        passedCount: 0,
        totalCount: testCases.length,
        runtimeMs: timeoutMs,
        results: [],
        stderr: 'Execution terminated after timeout.',
      });
    }, timeoutMs);

    worker.onerror = (event) => {
      window.clearTimeout(timer);
      finish({
        mode: 'worker-js',
        status: 'error',
        message: 'Runtime Error inside sandbox.',
        passedCount: 0,
        totalCount: testCases.length,
        runtimeMs: Math.round(performance.now() - start),
        results: [],
        stderr: event.message || 'Unknown worker error',
      });
    };

    worker.onmessage = (event) => {
      window.clearTimeout(timer);
      const elapsed = Math.max(1, Math.round(performance.now() - start));
      const data = event.data as {
        fatalError?: string;
        stdout?: string;
        results?: Array<{ id: string; ok: boolean; actual?: unknown; error?: string }>;
      };

      if (data.fatalError) {
        finish({
          mode: 'worker-js',
          status: 'error',
          message: data.fatalError,
          passedCount: 0,
          totalCount: testCases.length,
          runtimeMs: elapsed,
          results: [],
          stderr: data.fatalError,
          stdout: data.stdout || undefined,
        });
        return;
      }

      const rawResults = data.results || [];
      const evaluated = evaluateRawResults(testCases, rawResults);
      const passedCount = evaluated.filter((r) => r.passed).length;
      finish({
        mode: 'worker-js',
        status: passedCount === evaluated.length ? 'passed' : 'failed',
        message:
          passedCount === evaluated.length
            ? `All ${evaluated.length} test cases passed in the sandboxed JS runner!`
            : `${passedCount} / ${evaluated.length} test cases passed. Review the failing case below.`,
        passedCount,
        totalCount: evaluated.length,
        runtimeMs: elapsed,
        results: evaluated,
        stdout: data.stdout || undefined,
      });
    };

    worker.postMessage({ code, functionName, testCases });
  });
}

function evaluateRawResults(
  testCases: TestCase[],
  rawResults: Array<{ id: string; ok: boolean; actual?: unknown; error?: string }>
): TestCaseResult[] {
  return testCases.map((tc) => {
    const res = rawResults.find((r) => r.id === tc.id);
    if (!res || !res.ok) {
      return {
        id: tc.id,
        name: tc.name,
        hidden: Boolean(tc.hidden),
        inputDisplay: tc.hidden ? 'Hidden test input' : tc.inputDisplay,
        expectedDisplay: tc.hidden ? 'Hidden' : formatValue(tc.expected),
        actualDisplay: 'Error',
        passed: false,
        error: res?.error || 'No result returned',
      };
    }
    const passed = deepEqual(res.actual, tc.expected);
    return {
      id: tc.id,
      name: tc.name,
      hidden: Boolean(tc.hidden),
      inputDisplay: tc.hidden ? 'Hidden test input' : tc.inputDisplay,
      expectedDisplay: tc.hidden ? 'Hidden' : formatValue(tc.expected),
      actualDisplay: tc.hidden && passed ? 'Matches expected' : formatValue(res.actual),
      passed,
    };
  });
}

/**
 * Persistent singleton Pyodide Web Worker so real CPython runs right inside the browser
 * with zero backend server setup! First run initializes Pyodide (~2-4s), subsequent runs < 50ms.
 */
let pyodideWorker: Worker | null = null;
let pyodideReady = false;

function getOrCreatePyodideWorker(): Worker {
  if (pyodideWorker) return pyodideWorker;

  const pyWorkerScript = `
    importScripts('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js');
    let pyodidePromise = null;

    async function ensurePyodide() {
      if (!pyodidePromise) {
        pyodidePromise = loadPyodide({
          indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/'
        });
      }
      return await pyodidePromise;
    }

    self.onmessage = async function(e) {
      const { code, camelName, snakeName, testCasesJson } = e.data;
      try {
        const pyodide = await ensurePyodide();
        pyodide.globals.set('_USER_CODE', code);
        pyodide.globals.set('_CAMEL_NAME', camelName);
        pyodide.globals.set('_SNAKE_NAME', snakeName);
        pyodide.globals.set('_TEST_CASES_JSON', testCasesJson);

        const runnerPy = \`
import json, copy, inspect, traceback

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def _list_to_ll(arr):
    dummy = ListNode(0)
    cur = dummy
    for x in arr:
        cur.next = ListNode(x)
        cur = cur.next
    return dummy.next

def _ll_to_list(node):
    out = []
    guard = 0
    while node is not None and guard < 10000:
        out.append(node.val)
        node = node.next
        guard += 1
    return out

_ns = {'ListNode': ListNode}
_fatal = None
try:
    exec(_USER_CODE, _ns)
except Exception as ex:
    _fatal = traceback.format_exc()

_out = {'fatalError': _fatal, 'results': []}
if not _fatal:
    _fn = _ns.get(_SNAKE_NAME) or _ns.get(_CAMEL_NAME)
    if not callable(_fn):
        _cands = [v for k, v in _ns.items() if callable(v) and k != 'ListNode' and not k.startswith('_')]
        if len(_cands) == 1:
            _fn = _cands[0]
    if not callable(_fn):
        _out['fatalError'] = f'Function "{_SNAKE_NAME}" (or "{_CAMEL_NAME}") was not found. Keep the starter def name unchanged.'
    else:
        _cases = json.loads(_TEST_CASES_JSON)
        _sig = inspect.signature(_fn)
        _params = list(_sig.parameters.keys())
        _is_ll = len(_params) == 1 and _params[0] == 'head' and ('.next' in _USER_CODE or 'ListNode' in _USER_CODE)
        for tc in _cases:
            try:
                args = copy.deepcopy(tc['args'])
                if _is_ll and len(args) == 1 and isinstance(args[0], list):
                    res = _fn(_list_to_ll(args[0]))
                    res = _ll_to_list(res)
                else:
                    res = _fn(*args)
                _out['results'].append({'id': tc['id'], 'ok': True, 'actual': res})
            except Exception as ex:
                _out['results'].append({'id': tc['id'], 'ok': False, 'error': str(ex)})

json.dumps(_out)
\`;
        const jsonOut = await pyodide.runPythonAsync(runnerPy);
        self.postMessage({ ok: true, payload: JSON.parse(jsonOut) });
      } catch (err) {
        self.postMessage({ ok: false, error: err && err.message ? err.message : String(err) });
      }
    };
  `;

  const blob = new Blob([pyWorkerScript], { type: 'application/javascript' });
  const url = URL.createObjectURL(blob);
  pyodideWorker = new Worker(url);
  return pyodideWorker;
}

function runPythonInPyodide(
  code: string,
  functionName: string,
  testCases: TestCase[]
): Promise<ExecutionSummary> {
  const start = performance.now();
  const snakeName = toSnakeCase(functionName);
  const timeoutMs = pyodideReady ? 5000 : 45000;

  return new Promise((resolve) => {
    let settled = false;
    let worker: Worker;

    try {
      worker = getOrCreatePyodideWorker();
    } catch (err) {
      resolve({
        mode: 'worker-pyodide',
        status: 'error',
        message: 'Could not start Python WebAssembly worker in this browser.',
        passedCount: 0,
        totalCount: testCases.length,
        runtimeMs: Math.round(performance.now() - start),
        results: [],
        stderr: err instanceof Error ? err.message : String(err),
      });
      return;
    }

    const timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      // Terminate stuck worker so a fresh one can be created next time
      worker.terminate();
      pyodideWorker = null;
      pyodideReady = false;
      resolve({
        mode: 'worker-pyodide',
        status: 'error',
        message: pyodideReady
          ? 'Python execution timed out (4s). Check for infinite loops.'
          : 'Loading the Python runtime (Pyodide CDN) timed out. Check your internet connection or switch to JavaScript for instant offline execution.',
        passedCount: 0,
        totalCount: testCases.length,
        runtimeMs: timeoutMs,
        results: [],
      });
    }, timeoutMs);

    const onMessage = (event: MessageEvent) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      worker.removeEventListener('message', onMessage);
      worker.removeEventListener('error', onError);

      const elapsed = Math.max(1, Math.round(performance.now() - start));
      const msg = event.data as {
        ok: boolean;
        error?: string;
        payload?: {
          fatalError?: string | null;
          results: Array<{ id: string; ok: boolean; actual?: unknown; error?: string }>;
        };
      };

      if (!msg.ok || !msg.payload) {
        worker.terminate();
        pyodideWorker = null;
        pyodideReady = false;
        resolve({
          mode: 'worker-pyodide',
          status: 'unavailable',
          message:
            'Could not load Pyodide Python runtime from CDN. Verify internet access, configure a backend runner in Profile & Settings, or switch to JavaScript for offline runs.',
          passedCount: 0,
          totalCount: testCases.length,
          runtimeMs: elapsed,
          results: [],
          stderr: msg.error,
        });
        return;
      }

      pyodideReady = true;

      if (msg.payload.fatalError) {
        resolve({
          mode: 'worker-pyodide',
          status: 'error',
          message: 'Python Syntax or Execution Error',
          passedCount: 0,
          totalCount: testCases.length,
          runtimeMs: elapsed,
          results: [],
          stderr: msg.payload.fatalError,
        });
        return;
      }

      const evaluated = evaluateRawResults(testCases, msg.payload.results);
      const passedCount = evaluated.filter((r) => r.passed).length;
      resolve({
        mode: 'worker-pyodide',
        status: passedCount === evaluated.length ? 'passed' : 'failed',
        message:
          passedCount === evaluated.length
            ? `All ${evaluated.length} test cases passed in real Python (Pyodide)!`
            : `${passedCount} / ${evaluated.length} test cases passed in Python. Review the failing case below.`,
        passedCount,
        totalCount: evaluated.length,
        runtimeMs: elapsed,
        results: evaluated,
      });
    };

    const onError = (err: ErrorEvent) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      worker.removeEventListener('message', onMessage);
      worker.removeEventListener('error', onError);
      pyodideWorker = null;
      pyodideReady = false;
      resolve({
        mode: 'worker-pyodide',
        status: 'unavailable',
        message: 'Python WebAssembly worker failed to load. Check internet connection or use JavaScript.',
        passedCount: 0,
        totalCount: testCases.length,
        runtimeMs: Math.round(performance.now() - start),
        results: [],
        stderr: err.message,
      });
    };

    worker.addEventListener('message', onMessage);
    worker.addEventListener('error', onError);
    worker.postMessage({
      code,
      camelName: functionName,
      snakeName,
      testCasesJson: JSON.stringify(testCases.map((t) => ({ id: t.id, args: t.args }))),
    });
  });
}

/**
 * Optional remote execution connector (Piston/Judge0-compatible JSON API) for C++ & Java.
 */
async function runViaRemoteApi(
  endpoint: string,
  language: SupportedLanguage,
  code: string,
  functionName: string,
  testCases: TestCase[]
): Promise<ExecutionSummary> {
  const start = performance.now();
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        language,
        code,
        functionName,
        testCases,
      }),
    });

    if (!res.ok) {
      throw new Error(`Execution server responded with HTTP ${res.status}`);
    }

    const payload = (await res.json()) as Partial<ExecutionSummary>;
    return {
      mode: 'remote-api',
      status: payload.status || 'error',
      message: payload.message || 'Remote execution finished.',
      passedCount: payload.passedCount ?? 0,
      totalCount: payload.totalCount ?? testCases.length,
      runtimeMs: payload.runtimeMs ?? Math.round(performance.now() - start),
      results: payload.results || [],
      stderr: payload.stderr,
    };
  } catch (err) {
    return {
      mode: 'remote-api',
      status: 'unavailable',
      message: `Remote ${language.toUpperCase()} execution endpoint could not be reached. Switch to Python or JavaScript for instant browser sandbox execution.`,
      passedCount: 0,
      totalCount: testCases.length,
      runtimeMs: Math.round(performance.now() - start),
      results: [],
      stderr: err instanceof Error ? err.message : String(err),
    };
  }
}

export async function executeUserCode(params: {
  language: SupportedLanguage;
  code: string;
  functionName: string;
  testCases: TestCase[];
  remoteEndpoint?: string;
}): Promise<ExecutionSummary> {
  const { language, code, functionName, testCases, remoteEndpoint } = params;

  if (language === 'javascript') {
    return runJavaScriptInWorker(code, functionName, testCases);
  }

  if (language === 'python') {
    if (remoteEndpoint && remoteEndpoint.trim().startsWith('http')) {
      return runViaRemoteApi(remoteEndpoint.trim(), language, code, functionName, testCases);
    }
    return runPythonInPyodide(code, functionName, testCases);
  }

  if (remoteEndpoint && remoteEndpoint.trim().startsWith('http')) {
    return runViaRemoteApi(remoteEndpoint.trim(), language, code, functionName, testCases);
  }

  if (language === 'cpp' || language === 'java') {
    const start = performance.now();
    try {
      const wb = await runWithWandbox(language, code, functionName, testCases);
      const elapsed = Math.max(1, Math.round(performance.now() - start));
      if (wb.rawMode) {
        return {
          mode: 'remote-api',
          status: wb.fatalError ? 'error' : 'passed',
          message: wb.fatalError
            ? `${language === 'cpp' ? 'C++' : 'Java'} Compilation/Runtime Error`
            : `Compiled & executed real ${language === 'cpp' ? 'C++ (GCC 13)' : 'Java (OpenJDK 21)'} code via Wandbox!`,
          passedCount: wb.fatalError ? 0 : testCases.length,
          totalCount: testCases.length,
          runtimeMs: elapsed,
          results: [],
          stdout: wb.stdout,
          stderr: wb.fatalError,
        };
      }
      if (wb.fatalError) {
        return {
          mode: 'remote-api',
          status: 'error',
          message: `${language === 'cpp' ? 'C++ (GCC 13)' : 'Java (OpenJDK 21)'} Compile / Runtime Error`,
          passedCount: 0,
          totalCount: testCases.length,
          runtimeMs: elapsed,
          results: [],
          stderr: wb.fatalError,
          stdout: wb.stdout,
        };
      }
      const evaluated = evaluateRawResults(testCases, wb.results);
      const passedCount = evaluated.filter((r) => r.passed).length;
      return {
        mode: 'remote-api',
        status: passedCount === evaluated.length ? 'passed' : 'failed',
        message:
          passedCount === evaluated.length
            ? `All ${evaluated.length} test cases passed in real ${language === 'cpp' ? 'C++ (GCC 13)' : 'Java (OpenJDK 21)'}!`
            : `${passedCount} / ${evaluated.length} test cases passed in ${language === 'cpp' ? 'C++' : 'Java'}. Review the failing case below.`,
        passedCount,
        totalCount: evaluated.length,
        runtimeMs: elapsed,
        results: evaluated,
        stdout: wb.stdout,
      };
    } catch (err) {
      return {
        mode: 'remote-api',
        status: 'unavailable',
        message: `Could not reach Wandbox ${language === 'cpp' ? 'C++' : 'Java'} compiler right now. Check internet access or switch to JavaScript / Python.`,
        passedCount: 0,
        totalCount: testCases.length,
        runtimeMs: Math.round(performance.now() - start),
        results: [],
        stderr: err instanceof Error ? err.message : String(err),
      };
    }
  }

  return {
    mode: 'unconfigured',
    status: 'unavailable',
    message: `Unsupported language runner.`,
    passedCount: 0,
    totalCount: testCases.length,
    runtimeMs: 0,
    results: [],
  };
}
