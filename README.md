# DSA PlayLab — Interactive Data Structures & Algorithms Learning Platform

> **Learn DSA. Visualize Logic. Play. Code. Master Interviews.**
>
> **Live Demo:** https://kajalsinghhh.github.io/DSA-Virtual-Lab/

An interactive, game-based full-stack-ready learning platform built with **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **SVG algorithm visualizations**, and **Monaco Editor**.

## What Is Built

- **Dashboard & Design System**: Dark navy, purple, and blue glassmorphic theme inspired by modern coding platforms, with custom AI tutor and challenge summit illustrations, light/dark toggle, live search dropdown, streak & XP counters, 5 KPI cards (with SVG sparklines and circular progress ring), 10 glowing DSA category cards, Today's Challenge timer, Achievements preview, and cycling Learning Tips.
- **DSA Learning Library (1,000+ Capacity Architecture)**: Structured across all 10 DSA categories (`Arrays`, `Strings`, `Searching & Sorting`, `Linked Lists`, `Stacks & Queues`, `Recursion`, `Trees`, `Graphs`, `Dynamic Programming`, `Hashing`) with **667 verified interactive problems (50+ per section)** plus the **375-question DSA Sheet**.
- **Flagship Individual Problem Learning Page (Sections A–H)**:
  - **A.** Problem Description, examples, and constraints
  - **B.** Understand the Concept & key takeaways
  - **C.** Step-by-Step Logic walkthrough
  - **D.** Real Interactive Visual Animation (Play/Pause/Prev/Next/Reset, speed control, live pointers, arcs, variables, and hash map / stack state views)
  - **E.** Code Explanation (Python, C++, Java, JavaScript) with **active line highlighting synced to the visualizer**
  - **F.** Coding Playground (Monaco Editor + **real sandboxed Web Worker execution for JavaScript** with timeout guard, sample + hidden test cases, and configurable remote execution API for Python/C++/Java — zero fake results)
  - **G.** Complexity Analysis (Time & Space)
  - **H.** Learning Check concept quiz awarding XP on pass
- **DSA Interactive Mission Mode**: Step-prediction challenges with contextual hints on mistakes and accuracy-based XP rewards.
- **Visual Lab**: Independent interactive sandboxes for Arrays, Strings, Stack (LIFO), Queue (FIFO), Linked Lists, Binary Tree / BST Traversals, Graph BFS/DFS, and Bubble Sort.
- **Game Mechanics**: XP, levels, 8 unlockable badges, streak tracking, timed daily challenge, weekly coding missions, and live Leaderboard.
- **My Progress & Teacher Studio**: Topic-wise mastery bars, accuracy tracking, strong/focus areas, role switching (`Student` / `Teacher`), custom problem publishing, assignment creation, and Phase 7 **Supabase integration readiness**.

## Getting Started

1. **Install Node.js LTS** (if not installed):
   ```powershell
   winget install --id OpenJS.NodeJS.LTS -e
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Start the development server:**
   ```bash
   npm run dev
   ```
4. **Build for production:**
   ```bash
   npm run build
   ```

## Execution & Backend Notes

- **JavaScript** runs genuinely inside an isolated browser Blob Web Worker with a 2.5s timeout guard.
- **Python / C++ / Java** require a secure backend runner (Judge0 / Piston compatible API). Configure your endpoint URL in **Profile & Settings** — the platform never fakes execution results.
- **Supabase Sync (Phase 7)**: Configure your Supabase URL & anon key inside **Profile & Settings** when ready to move beyond localStorage persistence.
