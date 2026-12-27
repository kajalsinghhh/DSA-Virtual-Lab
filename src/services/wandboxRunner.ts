import { TestCase } from '../types/dsa';

const WANDBOX_API_URL = 'https://wandbox.org/api/compile.json';
const CPP_COMPILER = 'gcc-13.2.0';
const JAVA_COMPILER = 'openjdk-jdk-21+35';
const TC_MARKER = '__DSA_TC__:';

interface WandboxResponse {
  status?: string;
  compiler_error?: string;
  compiler_message?: string;
  program_output?: string;
  program_error?: string;
  program_message?: string;
}

export interface CompiledRunResult {
  ok: boolean;
  fatalError?: string;
  stdout?: string;
  results: Array<{ id: string; ok: boolean; actual?: unknown; error?: string }>;
  rawMode?: boolean;
}

function escapeStr(s: string): string {
  return JSON.stringify(s);
}

function toCppLiteral(val: unknown, typeHint: string): string {
  const t = typeHint.replace(/&|const/g, '').trim();
  if (t === 'ListNode*') {
    const arr = Array.isArray(val) ? val : [];
    return `_vecToLL({${arr.map((x) => Number(x)).join(', ')}})`;
  }
  if (t === 'int' || t === 'long' || t === 'long long' || t === 'double') {
    return String(val);
  }
  if (t === 'bool') {
    return val ? 'true' : 'false';
  }
  if (t === 'string' || t === 'std::string') {
    return `string(${escapeStr(String(val))})`;
  }
  if (t === 'vector<int>') {
    const arr = Array.isArray(val) ? val : [];
    return `vector<int>{${arr.map((x) => Number(x)).join(', ')}}`;
  }
  if (t === 'vector<double>') {
    const arr = Array.isArray(val) ? val : [];
    return `vector<double>{${arr.map((x) => Number(x)).join(', ')}}`;
  }
  if (t === 'vector<optional<int>>') {
    const arr = Array.isArray(val) ? val : [];
    return `vector<optional<int>>{${arr.map((x) => (x === null || x === undefined ? 'nullopt' : String(Number(x)))).join(', ')}}`;
  }
  if (t === 'vector<vector<int>>') {
    const rows = Array.isArray(val) ? val : [];
    return `vector<vector<int>>{${rows
      .map((r) => `{${(Array.isArray(r) ? r : []).map((x) => Number(x)).join(', ')}}`)
      .join(', ')}}`;
  }
  if (t === 'vector<string>') {
    const arr = Array.isArray(val) ? val : [];
    return `vector<string>{${arr.map((x) => `string(${escapeStr(String(x))})`).join(', ')}}`;
  }
  return String(val);
}

function toJavaLiteral(val: unknown, typeHint: string): string {
  const t = typeHint.trim();
  if (t === 'ListNode') {
    const arr = Array.isArray(val) ? val : [];
    return `_arrToLL(new int[]{${arr.map((x) => Number(x)).join(', ')}})`;
  }
  if (t === 'int' || t === 'long' || t === 'double') {
    return String(val);
  }
  if (t === 'boolean') {
    return val ? 'true' : 'false';
  }
  if (t === 'String') {
    return escapeStr(String(val));
  }
  if (t === 'int[]') {
    const arr = Array.isArray(val) ? val : [];
    return `new int[]{${arr.map((x) => Number(x)).join(', ')}}`;
  }
  if (t === 'double[]') {
    const arr = Array.isArray(val) ? val : [];
    return `new double[]{${arr.map((x) => Number(x)).join(', ')}}`;
  }
  if (t === 'Integer[]') {
    const arr = Array.isArray(val) ? val : [];
    return `new Integer[]{${arr.map((x) => (x === null || x === undefined ? 'null' : String(Number(x)))).join(', ')}}`;
  }
  if (t === 'int[][]') {
    const rows = Array.isArray(val) ? val : [];
    return `new int[][]{${rows
      .map((r) => `new int[]{${(Array.isArray(r) ? r : []).map((x) => Number(x)).join(', ')}}`)
      .join(', ')}}`;
  }
  if (t === 'String[]') {
    const arr = Array.isArray(val) ? val : [];
    return `new String[]{${arr.map((x) => escapeStr(String(x))).join(', ')}}`;
  }
  return String(val);
}

function parseCppSignature(code: string, fnName: string): { paramTypes: string[]; returnType: string } | null {
  const re = new RegExp(`([\\w:<>,\\*\\s&]+?)\\s+${fnName}\\s*\\(([^)]*)\\)`);
  const match = code.match(re);
  if (!match) return null;
  const returnType = match[1].trim().replace(/\s+/g, ' ');
  if (returnType === 'auto' || returnType.includes('//')) return null;
  const rawParams = match[2].trim();
  if (rawParams.includes('/*')) return null;
  const paramTypes = rawParams
    ? rawParams.split(',').map((p) => {
        const clean = p.trim();
        const lastSpace = clean.lastIndexOf(' ');
        return (lastSpace >= 0 ? clean.slice(0, lastSpace) : clean).trim();
      })
    : [];
  const supported = new Set([
    'int',
    'bool',
    'double',
    'long',
    'string',
    'std::string',
    'vector<int>',
    'vector<double>',
    'vector<optional<int>>',
    'vector<vector<int>>',
    'vector<string>',
    'ListNode*',
  ]);
  for (const pt of paramTypes) {
    const base = pt.replace(/&|const/g, '').trim();
    if (!supported.has(base)) return null;
  }
  return { paramTypes, returnType };
}

function parseJavaSignature(code: string, fnName: string): { paramTypes: string[]; returnType: string } | null {
  const re = new RegExp(`(?:public|private|protected)?\\s*(?:static\\s+)?([\\w<>\\[\\],\\s]+?)\\s+${fnName}\\s*\\(([^)]*)\\)`);
  const match = code.match(re);
  if (!match) return null;
  const returnType = match[1].trim().replace(/\s+/g, ' ');
  if (returnType === 'Object' || returnType.includes('//')) return null;
  const rawParams = match[2].trim();
  if (rawParams.includes('/*')) return null;
  const paramTypes = rawParams
    ? rawParams.split(',').map((p) => {
        const clean = p.trim();
        const lastSpace = clean.lastIndexOf(' ');
        return (lastSpace >= 0 ? clean.slice(0, lastSpace) : clean).trim();
      })
    : [];
  const supported = new Set(['int', 'boolean', 'double', 'long', 'String', 'int[]', 'double[]', 'Integer[]', 'int[][]', 'String[]', 'ListNode']);
  for (const pt of paramTypes) {
    if (!supported.has(pt.trim())) return null;
  }
  return { paramTypes, returnType };
}

function buildCppSource(code: string, fnName: string, testCases: TestCase[]): { source: string; hasHarness: boolean } {
  if (/\bint\s+main\s*\(/.test(code)) {
    return { source: code, hasHarness: false };
  }
  const sig = parseCppSignature(code, fnName);
  if (!sig) {
    return {
      source: `#include <bits/stdc++.h>\nusing namespace std;\n${code}\nint main(){ return 0; }`,
      hasHarness: false,
    };
  }

  const calls = testCases
    .map((tc, i) => {
      const decls = tc.args
        .map((arg, j) => `  auto _arg_${i}_${j} = ${toCppLiteral(arg, sig.paramTypes[j])};`)
        .join('\n');
      const argNames = tc.args.map((_, j) => `_arg_${i}_${j}`).join(', ');
      return `{\n${decls}\n  auto _res = ${fnName}(${argNames});\n  cout << "${TC_MARKER}${tc.id}:" << _toJson(_res) << "\\n";\n}`;
    })
    .join('\n');

  const source = `#include <bits/stdc++.h>
using namespace std;

struct ListNode {
  int val;
  ListNode* next;
  ListNode(int x) : val(x), next(nullptr) {}
};

ListNode* _vecToLL(const vector<int>& arr) {
  ListNode dummy(0);
  ListNode* cur = &dummy;
  for (int x : arr) { cur->next = new ListNode(x); cur = cur->next; }
  return dummy.next;
}

string _toJson(int v) { return to_string(v); }
string _toJson(long long v) { return to_string(v); }
string _toJson(double v) { return to_string(v); }
string _toJson(bool v) { return v ? "true" : "false"; }
string _toJson(const string& s) { return "\\"" + s + "\\""; }
string _toJson(const vector<int>& v) {
  string r = "[";
  for (size_t i = 0; i < v.size(); i++) { if (i) r += ","; r += to_string(v[i]); }
  return r + "]";
}
string _toJson(const vector<double>& v) {
  ostringstream oss;
  oss << "[";
  for (size_t i = 0; i < v.size(); i++) { if (i) oss << ","; oss << setprecision(12) << v[i]; }
  oss << "]";
  return oss.str();
}
string _toJson(const vector<vector<int>>& v) {
  string r = "[";
  for (size_t i = 0; i < v.size(); i++) { if (i) r += ","; r += _toJson(v[i]); }
  return r + "]";
}
string _toJson(const vector<string>& v) {
  string r = "[";
  for (size_t i = 0; i < v.size(); i++) { if (i) r += ","; r += _toJson(v[i]); }
  return r + "]";
}
string _toJson(ListNode* head) {
  string r = "["; int guard = 0;
  while (head && guard++ < 10000) {
    if (guard > 1) r += ",";
    r += to_string(head->val);
    head = head->next;
  }
  return r + "]";
}

${code}

int main() {
${calls}
  return 0;
}
`;
  return { source, hasHarness: true };
}

function buildJavaSource(code: string, fnName: string, testCases: TestCase[]): { source: string; hasHarness: boolean } {
  if (/\bstatic\s+void\s+main\s*\(/.test(code)) {
    return { source: code, hasHarness: false };
  }
  const sig = parseJavaSignature(code, fnName);
  if (!sig) {
    return {
      source: `import java.util.*;\nclass prog {\n${code}\npublic static void main(String[] args) {}\n}`,
      hasHarness: false,
    };
  }

  const calls = testCases
    .map((tc) => {
      const args = tc.args.map((arg, j) => toJavaLiteral(arg, sig.paramTypes[j])).join(', ');
      return `    try {\n      Object _r = sol.${fnName}(${args});\n      System.out.println("${TC_MARKER}${tc.id}:" + _toJson(_r));\n    } catch (Exception _e) {\n      System.out.println("${TC_MARKER}${tc.id}:__ERR__:" + _e.getMessage());\n    }`;
    })
    .join('\n');

  const source = `import java.util.*;

class ListNode {
  int val;
  ListNode next;
  ListNode(int val) { this.val = val; }
  ListNode(int val, ListNode next) { this.val = val; this.next = next; }
}

class Solution {
${code}
}

class prog {
  static ListNode _arrToLL(int[] arr) {
    ListNode dummy = new ListNode(0);
    ListNode cur = dummy;
    for (int x : arr) { cur.next = new ListNode(x); cur = cur.next; }
    return dummy.next;
  }

  static String _toJson(Object o) {
    if (o == null) return "[]";
    if (o instanceof ListNode) {
      StringBuilder sb = new StringBuilder("[");
      ListNode cur = (ListNode) o;
      int g = 0;
      while (cur != null && g++ < 10000) {
        if (g > 1) sb.append(",");
        sb.append(cur.val);
        cur = cur.next;
      }
      return sb.append("]").toString();
    }
    if (o instanceof int[]) {
      return Arrays.toString((int[]) o).replace(" ", "");
    }
    if (o instanceof double[]) {
      return Arrays.toString((double[]) o).replace(" ", "");
    }
    if (o instanceof int[][]) {
      int[][] m = (int[][]) o;
      StringBuilder sb = new StringBuilder("[");
      for (int i = 0; i < m.length; i++) {
        if (i > 0) sb.append(",");
        sb.append(_toJson(m[i]));
      }
      return sb.append("]").toString();
    }
    if (o instanceof List<?>) {
      List<?> list = (List<?>) o;
      StringBuilder sb = new StringBuilder("[");
      for (int i = 0; i < list.size(); i++) {
        if (i > 0) sb.append(",");
        sb.append(_toJson(list.get(i)));
      }
      return sb.append("]").toString();
    }
    if (o instanceof String) return "\\"" + o + "\\"";
    return String.valueOf(o);
  }

  public static void main(String[] args) {
    Solution sol = new Solution();
${calls}
  }
}
`;
  return { source, hasHarness: true };
}

export async function runWithWandbox(
  language: 'cpp' | 'java',
  code: string,
  functionName: string,
  testCases: TestCase[]
): Promise<CompiledRunResult> {
  const compiler = language === 'cpp' ? CPP_COMPILER : JAVA_COMPILER;
  const built =
    language === 'cpp'
      ? buildCppSource(code, functionName, testCases)
      : buildJavaSource(code, functionName, testCases);

  const res = await fetch(WANDBOX_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      compiler,
      code: built.source,
    }),
  });

  if (!res.ok) {
    throw new Error(`Wandbox compiler returned HTTP ${res.status}`);
  }

  const data = (await res.json()) as WandboxResponse;
  const compileErr = (data.compiler_error || '').trim();
  if (compileErr) {
    return {
      ok: false,
      fatalError: compileErr,
      results: [],
    };
  }

  const progOut = data.program_output || '';
  const progErr = (data.program_error || '').trim();

  if (!built.hasHarness) {
    return {
      ok: data.status === '0',
      rawMode: true,
      stdout: progOut.trim() || '(Program compiled and exited cleanly with no stdout)',
      fatalError: data.status !== '0' ? progErr || `Exited with status ${data.status}` : undefined,
      results: [],
    };
  }

  const lines = progOut.split('\n');
  const parsedMap = new Map<string, { ok: boolean; actual?: unknown; error?: string }>();
  const userLogs: string[] = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    if (line.startsWith(TC_MARKER)) {
      const rest = line.slice(TC_MARKER.length);
      const sep = rest.indexOf(':');
      if (sep !== -1) {
        const id = rest.slice(0, sep);
        const valStr = rest.slice(sep + 1);
        if (valStr.startsWith('__ERR__:')) {
          parsedMap.set(id, { ok: false, error: valStr.slice(8) });
        } else {
          try {
            parsedMap.set(id, { ok: true, actual: JSON.parse(valStr) });
          } catch {
            parsedMap.set(id, { ok: true, actual: valStr });
          }
        }
      }
    } else {
      userLogs.push(rawLine);
    }
  }

  if (parsedMap.size === 0 && progErr) {
    return {
      ok: false,
      fatalError: progErr,
      stdout: userLogs.join('\n') || undefined,
      results: [],
    };
  }

  const results = testCases.map((tc) => {
    const hit = parsedMap.get(tc.id);
    if (!hit) {
      return { id: tc.id, ok: false, error: progErr || 'No test output received.' };
    }
    return { id: tc.id, ...hit };
  });

  return {
    ok: true,
    results,
    stdout: userLogs.join('\n') || undefined,
  };
}
