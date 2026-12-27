import { ArrayVizPointer, Difficulty, Problem, ProblemExample, QuizQuestion, TopicId } from '../../types/dsa';

export interface CompactProblemSpec {
  id: string;
  title: string;
  topicId: TopicId;
  difficulty: Difficulty;
  pattern: string;
  description: string;
  examples: ProblemExample[];
  constraints?: string[];
  concept: string;
  takeaways: [string, string];
  approach: string;
  whyItWorks: string;
  walkthrough: string[];
  time: string;
  space: string;
  functionName: string;
  paramsSig: string;
  jsBody: string;
  pyBody: string;
  cppCode?: string;
  javaCode?: string;
  vizArray: (number | string)[];
  vizHighlight?: number[];
  vizFound?: number[];
  vizPointers?: ArrayVizPointer[];
  vizResultLabel: string;
  testCases: Array<{
    name: string;
    inputDisplay: string;
    args: unknown[];
    expected: unknown;
    hidden?: boolean;
  }>;
  quiz?: QuizQuestion[];
}

function toSnakeCase(name: string): string {
  return name.replace(/[A-Z]/g, (m) => `_${m.toLowerCase()}`);
}

function indentLines(body: string, spaces = 2): string {
  const pad = ' '.repeat(spaces);
  return body
    .trim()
    .split('\n')
    .map((l) => `${pad}${l}`)
    .join('\n');
}

function inferCppType(val: unknown): string {
  if (typeof val === 'boolean') return 'bool';
  if (typeof val === 'number') return Number.isInteger(val) ? 'int' : 'double';
  if (typeof val === 'string') return 'string';
  if (Array.isArray(val)) {
    if (val.length === 0) return 'vector<int>';
    if (val.some((x) => x === null)) return 'vector<optional<int>>';
    if (Array.isArray(val[0])) {
      const inner = val[0] as unknown[];
      if (inner.length > 0 && typeof inner[0] === 'string') return 'vector<vector<string>>';
      return 'vector<vector<int>>';
    }
    if (typeof val[0] === 'string') return 'vector<string>';
    if (typeof val[0] === 'number' && val.some((x) => typeof x === 'number' && !Number.isInteger(x))) {
      return 'vector<double>';
    }
    return 'vector<int>';
  }
  return 'auto';
}

function inferJavaType(val: unknown): string {
  if (typeof val === 'boolean') return 'boolean';
  if (typeof val === 'number') return Number.isInteger(val) ? 'int' : 'double';
  if (typeof val === 'string') return 'String';
  if (Array.isArray(val)) {
    if (val.length === 0) return 'int[]';
    if (val.some((x) => x === null)) return 'Integer[]';
    if (Array.isArray(val[0])) {
      const inner = val[0] as unknown[];
      if (inner.length > 0 && typeof inner[0] === 'string') return 'String[][]';
      return 'int[][]';
    }
    if (typeof val[0] === 'string') return 'String[]';
    if (typeof val[0] === 'number' && val.some((x) => typeof x === 'number' && !Number.isInteger(x))) {
      return 'double[]';
    }
    return 'int[]';
  }
  return 'Object';
}

function defaultJavaReturn(retType: string): string {
  if (retType === 'int' || retType === 'double') return '0';
  if (retType === 'boolean') return 'false';
  if (retType === 'String') return '""';
  if (retType === 'int[]') return 'new int[0]';
  if (retType === 'double[]') return 'new double[0]';
  if (retType === 'String[]') return 'new String[0]';
  if (retType === 'Integer[]') return 'new Integer[0]';
  if (retType === 'int[][]') return 'new int[0][]';
  if (retType === 'String[][]') return 'new String[0][]';
  return 'null';
}

function defaultCppReturn(retType: string): string {
  if (retType === 'int' || retType === 'double') return '0';
  if (retType === 'bool') return 'false';
  if (retType === 'string') return '""';
  return '{}';
}

export function buildCompactProblem(spec: CompactProblemSpec): Problem {
  const pyName = toSnakeCase(spec.functionName);
  const xpReward = spec.difficulty === 'Hard' ? 220 : spec.difficulty === 'Medium' ? 140 : 85;
  const estimatedMinutes = spec.difficulty === 'Hard' ? 22 : spec.difficulty === 'Medium' ? 14 : 9;

  const paramNames = spec.paramsSig
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const sampleArgs = spec.testCases[0]?.args ?? [];
  const sampleExpected = spec.testCases[0]?.expected;

  const cppRet = inferCppType(sampleExpected);
  const cppParams = paramNames
    .map((name, i) => {
      const t = inferCppType(sampleArgs[i]);
      return t.startsWith('vector') ? `${t}& ${name}` : `${t} ${name}`;
    })
    .join(', ');

  const javaRet = inferJavaType(sampleExpected);
  const javaParams = paramNames
    .map((name, i) => `${inferJavaType(sampleArgs[i])} ${name}`)
    .join(', ');

  const jsCode = `function ${spec.functionName}(${spec.paramsSig}) {\n${indentLines(spec.jsBody, 2)}\n}`;
  const pyCode = `def ${pyName}(${spec.paramsSig}):\n${indentLines(spec.pyBody, 4)}`;
  const cppCode =
    spec.cppCode ??
    `// Optimal ${spec.pattern} (${spec.time} time, ${spec.space} space)\n// Full reference code is in JS / Python tabs; write C++ below to compile live with GCC 13.\n${cppRet} ${spec.functionName}(${cppParams}) {\n    // Approach: ${spec.approach}\n    return ${defaultCppReturn(cppRet)};\n}`;
  const javaCode =
    spec.javaCode ??
    `// Optimal ${spec.pattern} (${spec.time} time, ${spec.space} space)\n// Full reference code is in JS / Python tabs; write Java below to compile live with OpenJDK 21.\npublic ${javaRet} ${spec.functionName}(${javaParams}) {\n    // Approach: ${spec.approach}\n    return ${defaultJavaReturn(javaRet)};\n}`;

  const starterJs = `function ${spec.functionName}(${spec.paramsSig}) {\n  // Solve using ${spec.pattern}\n  \n}`;
  const starterPy = `def ${pyName}(${spec.paramsSig}):\n    # Solve using ${spec.pattern}\n    pass`;

  const defaultQuiz: QuizQuestion[] = spec.quiz ?? [
    {
      id: `${spec.id}-q1`,
      question: `Which core pattern drives the optimal solution for "${spec.title}"?`,
      options: [spec.pattern, 'Random Guessing', 'Bubble Sort Only', 'Exponential Enumeration'],
      correctIndex: 0,
      explanation: `${spec.approach}`,
      whyUsed: spec.whyItWorks,
    },
    {
      id: `${spec.id}-q2`,
      question: `What is the target time complexity of the optimal approach?`,
      options: [spec.time, 'O(n³)', 'O(2^n)', 'O(n!)'],
      correctIndex: 0,
      explanation: `${spec.title} optimizes down to ${spec.time} time with ${spec.space} auxiliary space.`,
    },
    {
      id: `${spec.id}-q3`,
      question: `Why is "${spec.takeaways[0]}" important here?`,
      options: [
        'It preserves the loop invariant and handles edge cases cleanly',
        'It slows the code down intentionally',
        'It forces O(n²) comparisons',
        'It is only cosmetic',
      ],
      correctIndex: 0,
      explanation: spec.takeaways[1],
    },
  ];

  const midIdx = Math.min(spec.vizArray.length - 1, Math.max(0, Math.floor(spec.vizArray.length / 2)));

  return {
    id: spec.id,
    slug: spec.id,
    title: spec.title,
    topicId: spec.topicId,
    difficulty: spec.difficulty,
    patterns: [spec.pattern],
    tags: [spec.pattern, spec.difficulty],
    xpReward,
    estimatedMinutes,
    description: spec.description,
    examples: spec.examples,
    constraints: spec.constraints ?? ['Input fits within standard 32/64-bit bounds', 'Handle edge cases cleanly'],
    conceptExplanation: spec.concept,
    conceptTakeaways: spec.takeaways,
    logicBreakdown: {
      whatIsAsked: spec.description,
      approach: spec.approach,
      whyItWorks: spec.whyItWorks,
      walkthrough: spec.walkthrough,
    },
    complexity: {
      time: spec.time,
      timeExplanation: `Runs in ${spec.time} using ${spec.pattern}.`,
      space: spec.space,
      spaceExplanation: `Requires ${spec.space} auxiliary memory.`,
    },
    codeSolutions: {
      javascript: jsCode,
      python: pyCode,
      cpp: cppCode,
      java: javaCode,
    },
    variableNotes: [
      { name: spec.paramsSig, role: 'Primary input parameter(s) passed into the function.' },
      { name: spec.pattern, role: spec.approach },
    ],
    whyUsed: [
      {
        item: spec.pattern,
        why: spec.whyItWorks,
        vsAlternative: `Improves over naive brute force to achieve ${spec.time} time.`,
      },
      {
        item: spec.takeaways[0],
        why: spec.takeaways[1],
      },
    ],
    starterCode: {
      javascript: starterJs,
      python: starterPy,
      cpp: cppCode,
      java: javaCode,
    },
    functionName: spec.functionName,
    testCases: spec.testCases.map((tc, idx) => ({
      id: `${spec.id}-tc${idx + 1}`,
      ...tc,
    })),
    steps: [
      {
        title: 'Initialize State & Inputs',
        description: `Prepare ${spec.pattern} state for "${spec.title}".`,
        array: spec.vizArray,
        highlightIndices: [0],
        pointers: [{ index: 0, label: 'start', color: 'cyan' }],
        variables: { pattern: spec.pattern, targetTime: spec.time },
        badge: { text: `Setup: ${spec.pattern}`, tone: 'info' },
        codeLine: { javascript: 2, python: 2, cpp: 3, java: 3 },
      },
      {
        title: 'Process Core Transition',
        description: spec.approach,
        array: spec.vizArray,
        highlightIndices: spec.vizHighlight ?? [0, midIdx],
        pointers: spec.vizPointers ?? [{ index: midIdx, label: 'scan', color: 'purple' }],
        variables: { stage: 'processing', space: spec.space },
        badge: { text: spec.walkthrough[1] || spec.approach, tone: 'info' },
        codeLine: { javascript: 3, python: 3, cpp: 4, java: 4 },
      },
      {
        title: 'Result Verified',
        description: `${spec.whyItWorks} Result: ${spec.vizResultLabel}.`,
        array: spec.vizArray,
        foundIndices: spec.vizFound ?? [spec.vizArray.length - 1],
        variables: { output: spec.vizResultLabel },
        badge: { text: `${spec.vizResultLabel} ✓`, tone: 'success' },
        codeLine: { javascript: Math.max(3, jsCode.split('\n').length - 1), python: Math.max(3, pyCode.split('\n').length), cpp: 4, java: 5 },
      },
    ],
    quiz: defaultQuiz,
  };
}
