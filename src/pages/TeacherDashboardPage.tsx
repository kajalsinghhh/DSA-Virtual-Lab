import React, { useState } from 'react';
import {
  BookPlus,
  ClipboardList,
  GraduationCap,
  Trash2,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Difficulty, Problem, TopicId } from '../types/dsa';
import { DSA_TOPICS } from '../data/topics';

export const TeacherDashboardPage: React.FC = () => {
  const { state, allProblems, addCustomProblem, deleteCustomProblem, addAssignment, setRole } = useApp();

  const [title, setTitle] = useState('');
  const [topicId, setTopicId] = useState<TopicId>('arrays');
  const [difficulty, setDifficulty] = useState<Difficulty>('Easy');
  const [description, setDescription] = useState('');

  const [assignTitle, setAssignTitle] = useState('');
  const [assignDue, setAssignDue] = useState('2027-01-10');
  const [assignDesc, setAssignDesc] = useState('');

  if (state.role !== 'teacher') {
    return (
      <div className="glass-card rounded-3xl p-10 text-center space-y-4">
        <GraduationCap className="w-12 h-12 text-emerald-400 mx-auto" />
        <h2 className="text-xl font-extrabold text-white">Teacher Studio Locked</h2>
        <p className="text-sm text-slate-400 max-w-md mx-auto">
          Switch to Teacher / Admin mode to publish new questions, build assignments, and review class performance.
        </p>
        <button
          onClick={() => setRole('teacher')}
          className="px-5 py-2.5 rounded-xl text-sm font-bold text-white btn-primary"
        >
          Switch to Teacher Mode
        </button>
      </div>
    );
  }

  const handlePublishProblem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const id = `custom-${Date.now()}`;
    const newProblem: Problem = {
      id,
      slug: id,
      title: title.trim(),
      topicId,
      difficulty,
      patterns: ['Custom Teacher Problem'],
      tags: ['Class Assignment'],
      xpReward: difficulty === 'Hard' ? 220 : difficulty === 'Medium' ? 150 : 100,
      estimatedMinutes: 15,
      description: description.trim(),
      examples: [{ input: 'nums = [1, 2, 3]', output: '6', explanation: 'Edit test cases when connected to Supabase.' }],
      constraints: ['Added via Teacher Studio'],
      conceptExplanation: 'Analyze the input structure carefully and verify edge cases before writing code.',
      conceptTakeaways: ['Trace on a small example first.', 'Check time and space complexity.'],
      logicBreakdown: {
        whatIsAsked: description.trim(),
        approach: 'Design a clean O(n) pass where possible.',
        whyItWorks: 'Verifiable against sample inputs.',
        walkthrough: ['Read inputs.', 'Process elements.', 'Return computed output.'],
      },
      complexity: {
        time: 'O(n)',
        timeExplanation: 'Single linear pass target.',
        space: 'O(1)',
        spaceExplanation: 'Aim for minimal extra allocations.',
      },
      codeSolutions: {
        javascript: `function solve(nums) {\n  return nums.reduce((a, b) => a + b, 0);\n}`,
        python: `def solve(nums):\n    return sum(nums)`,
        cpp: `int solve(vector<int>& nums) {\n    return accumulate(nums.begin(), nums.end(), 0);\n}`,
        java: `public int solve(int[] nums) {\n    int s = 0; for (int x : nums) s += x; return s;\n}`,
      },
      variableNotes: [{ name: 'nums', role: 'Input array argument.' }],
      starterCode: {
        javascript: `function solve(nums) {\n  // Implement solution\n  \n}`,
        python: `def solve(nums):\n    pass`,
        cpp: `int solve(vector<int>& nums) { return 0; }`,
        java: `public int solve(int[] nums) { return 0; }`,
      },
      functionName: 'solve',
      testCases: [{ id: 'c1', name: 'Sample sum check', inputDisplay: 'nums=[1,2,3]', args: [[1, 2, 3]], expected: 6 }],
      steps: [
        {
          title: 'Starter Trace',
          description: 'Walk through [1, 2, 3] and verify your solution inside the coding playground.',
          array: [1, 2, 3],
          highlightIndices: [0, 1, 2],
          badge: { text: 'Custom Problem Ready', tone: 'info' },
          codeLine: { javascript: 2, python: 2, cpp: 2, java: 2 },
        },
      ],
      quiz: [
        {
          id: 'cq1',
          question: 'What is the first habit before coding any DSA problem?',
          options: ['Trace a small example by hand', 'Skip edge cases', 'Guess blindly', 'Copy code'],
          correctIndex: 0,
          explanation: 'Manual tracing catches logical mistakes immediately.',
        },
      ],
      isCustom: true,
      createdBy: state.name,
    };

    addCustomProblem(newProblem);
    setTitle('');
    setDescription('');
  };

  const handleAddAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assignTitle.trim()) return;
    addAssignment({
      id: `assign-${Date.now()}`,
      title: assignTitle.trim(),
      dueDate: assignDue,
      description: assignDesc.trim() || 'Complete visualizations, quizzes, and coding submissions.',
      problemIds: allProblems.slice(0, 3).map((p) => p.id),
      createdAt: new Date().toISOString().slice(0, 10),
    });
    setAssignTitle('');
    setAssignDesc('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
            <GraduationCap className="w-4 h-4" />
            Teacher / Admin Studio
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
            Class & Curriculum Management
          </h1>
        </div>
      </div>

      {/* Quick Class Overview Metrics (sample demo cohort stats) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card rounded-2xl p-5 flex items-center gap-4">
          <Users className="w-8 h-8 text-cyan-400" />
          <div>
            <div className="text-2xl font-extrabold text-white">42</div>
            <div className="text-xs text-slate-400">Active Students (Cohort Demo)</div>
          </div>
        </div>
        <div className="glass-card rounded-2xl p-5 flex items-center gap-4">
          <BookPlus className="w-8 h-8 text-violet-400" />
          <div>
            <div className="text-2xl font-extrabold text-white">{allProblems.length}</div>
            <div className="text-xs text-slate-400">Published Questions</div>
          </div>
        </div>
        <div className="glass-card rounded-2xl p-5 flex items-center gap-4">
          <ClipboardList className="w-8 h-8 text-emerald-400" />
          <div>
            <div className="text-2xl font-extrabold text-white">{state.assignments.length}</div>
            <div className="text-xs text-slate-400">Active Assignments</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Publish Question Form */}
        <form onSubmit={handlePublishProblem} className="glass-card rounded-2xl p-5 space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <BookPlus className="w-4 h-4 text-violet-400" />
            Add Question to Library
          </h2>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Question title (e.g. Sum of Array Elements)"
            required
            className="w-full h-10 px-3 rounded-xl bg-[#0B0E1D] border border-white/15 text-xs text-white"
          />
          <div className="grid grid-cols-2 gap-3">
            <select
              value={topicId}
              onChange={(e) => setTopicId(e.target.value as TopicId)}
              className="h-10 px-3 rounded-xl bg-[#0B0E1D] border border-white/15 text-xs text-white"
            >
              {DSA_TOPICS.map((t) => (
                <option key={t.id} value={t.id}>{t.title}</option>
              ))}
            </select>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as Difficulty)}
              className="h-10 px-3 rounded-xl bg-[#0B0E1D] border border-white/15 text-xs text-white"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            placeholder="Problem statement..."
            required
            className="w-full p-3 rounded-xl bg-[#0B0E1D] border border-white/15 text-xs text-white"
          />
          <button type="submit" className="w-full py-2.5 rounded-xl text-xs font-bold text-white btn-primary">
            Publish Question to Library
          </button>

          {state.customProblems.length > 0 && (
            <div className="pt-3 border-t border-white/10 space-y-2">
              <div className="text-[11px] font-bold text-slate-400 uppercase">Your Published Problems</div>
              {state.customProblems.map((cp) => (
                <div key={cp.id} className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.04] text-xs">
                  <span className="font-semibold text-white">{cp.title}</span>
                  <button
                    type="button"
                    onClick={() => deleteCustomProblem(cp.id)}
                    className="text-rose-400 hover:text-rose-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </form>

        {/* Create Assignment */}
        <div className="glass-card rounded-2xl p-5 space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <ClipboardList className="w-4 h-4 text-emerald-400" />
            Create Assignment
          </h2>
          <form onSubmit={handleAddAssignment} className="space-y-3">
            <input
              value={assignTitle}
              onChange={(e) => setAssignTitle(e.target.value)}
              placeholder="Assignment title (e.g. Week 2: Two Pointers Lab)"
              required
              className="w-full h-10 px-3 rounded-xl bg-[#0B0E1D] border border-white/15 text-xs text-white"
            />
            <input
              type="date"
              value={assignDue}
              onChange={(e) => setAssignDue(e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-[#0B0E1D] border border-white/15 text-xs text-white"
            />
            <textarea
              value={assignDesc}
              onChange={(e) => setAssignDesc(e.target.value)}
              rows={2}
              placeholder="Instructions for students..."
              className="w-full p-3 rounded-xl bg-[#0B0E1D] border border-white/15 text-xs text-white"
            />
            <button type="submit" className="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors">
              Create Assignment
            </button>
          </form>

          <div className="pt-3 border-t border-white/10 space-y-2">
            {state.assignments.map((a) => (
              <div key={a.id} className="rounded-xl bg-white/[0.04] border border-white/10 p-3 space-y-1">
                <div className="flex items-center justify-between text-xs font-bold text-white">
                  <span>{a.title}</span>
                  <span className="text-emerald-300 font-mono text-[10px]">Due {a.dueDate}</span>
                </div>
                <p className="text-[11px] text-slate-400">{a.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
