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

export function buildCompactProblem(spec: CompactProblemSpec): Problem {
  const pyName = toSnakeCase(spec.functionName);
  const xpReward = spec.difficulty === 'Hard' ? 220 : spec.difficulty === 'Medium' ? 140 : 85;
  const estimatedMinutes = spec.difficulty === 'Hard' ? 22 : spec.difficulty === 'Medium' ? 14 : 9;

  const jsCode = `function ${spec.functionName}(${spec.paramsSig}) {\n${indentLines(spec.jsBody, 2)}\n}`;
  const pyCode = `def ${pyName}(${spec.paramsSig}):\n${indentLines(spec.pyBody, 4)}`;
  const cppCode = `// Optimal ${spec.pattern} (${spec.time} time, ${spec.space} space)\n// See JavaScript / Python tabs for instant browser execution\nauto ${spec.functionName}(/* ${spec.paramsSig} */) {\n    // ${spec.approach}\n}`;
  const javaCode = `// Optimal ${spec.pattern} (${spec.time} time, ${spec.space} space)\n// See JavaScript / Python tabs for instant browser execution\npublic Object ${spec.functionName}(/* ${spec.paramsSig} */) {\n    // ${spec.approach}\n    return null;\n}`;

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
