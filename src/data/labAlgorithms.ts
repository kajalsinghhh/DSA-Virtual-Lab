export type SortAlgorithm = 'bubble' | 'merge' | 'quick';
export type SearchAlgorithm = 'linear' | 'binary';

export interface SortFrame {
  bars: number[];
  active: number[];
  sorted: number[];
  pivot?: number;
  comparisons: number;
  swaps: number;
  msg: string;
}

export interface SearchFrame {
  probe: number | null;
  found: number | null;
  low?: number;
  high?: number;
  comparisons: number;
  msg: string;
}

export const SORT_ALGO_META: Record<
  SortAlgorithm,
  {
    label: string;
    timeBest: string;
    timeAvg: string;
    timeWorst: string;
    space: string;
    stable: string;
    takeaway: string;
  }
> = {
  bubble: {
    label: 'Bubble Sort',
    timeBest: 'O(n)',
    timeAvg: 'O(n²)',
    timeWorst: 'O(n²)',
    space: 'O(1)',
    stable: 'Yes',
    takeaway:
      'Bubble Sort swaps adjacent inversions so the largest value bubbles to the right each pass. Simple to trace, but quadratic O(n²) on large inputs.',
  },
  merge: {
    label: 'Merge Sort',
    timeBest: 'O(n log n)',
    timeAvg: 'O(n log n)',
    timeWorst: 'O(n log n)',
    space: 'O(n)',
    stable: 'Yes',
    takeaway:
      'Merge Sort divides the array in half recursively and merges sorted halves in O(n log n) guaranteed worst-case time, using O(n) extra scratch space.',
  },
  quick: {
    label: 'Quick Sort',
    timeBest: 'O(n log n)',
    timeAvg: 'O(n log n)',
    timeWorst: 'O(n²)',
    space: 'O(log n)',
    stable: 'No',
    takeaway:
      'Quick Sort picks a pivot, partitions smaller elements left and larger elements right in place, and recurses — fast in practice with O(log n) stack space.',
  },
};

export const SEARCH_ALGO_META: Record<
  SearchAlgorithm,
  {
    label: string;
    timeBest: string;
    timeAvg: string;
    timeWorst: string;
    space: string;
    requirement: string;
    takeaway: string;
  }
> = {
  linear: {
    label: 'Linear Search',
    timeBest: 'O(1)',
    timeAvg: 'O(n)',
    timeWorst: 'O(n)',
    space: 'O(1)',
    requirement: 'Works on sorted & unsorted arrays',
    takeaway:
      'Linear Search checks indices 0, 1, 2... sequentially. It needs no pre-sorting, making it great for small or unsorted arrays, at O(n) worst-case cost.',
  },
  binary: {
    label: 'Binary Search',
    timeBest: 'O(1)',
    timeAvg: 'O(log n)',
    timeWorst: 'O(log n)',
    space: 'O(1)',
    requirement: 'Requires sorted array',
    takeaway:
      'Binary Search compares the midpoint and discards half of the remaining sorted range each step — shrinking 1,000,000 items to <= 20 checks!',
  },
};

export function generateSortFrames(algo: SortAlgorithm, initialBars: number[]): SortFrame[] {
  const a = [...initialBars];
  const frames: SortFrame[] = [];
  let comparisons = 0;
  let swaps = 0;

  if (algo === 'bubble') {
    const sorted: number[] = [];
    for (let i = 0; i < a.length - 1; i++) {
      let swapped = false;
      for (let j = 0; j < a.length - 1 - i; j++) {
        comparisons++;
        frames.push({
          bars: [...a],
          active: [j, j + 1],
          sorted: [...sorted],
          comparisons,
          swaps,
          msg: `Compare index ${j} (${a[j]}) and ${j + 1} (${a[j + 1]}).`,
        });
        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          swaps++;
          swapped = true;
          frames.push({
            bars: [...a],
            active: [j, j + 1],
            sorted: [...sorted],
            comparisons,
            swaps,
            msg: `Swapped ${a[j + 1]} and ${a[j]} so larger value moves right.`,
          });
        }
      }
      sorted.push(a.length - 1 - i);
      if (!swapped) break;
    }
    frames.push({
      bars: [...a],
      active: [],
      sorted: a.map((_, idx) => idx),
      comparisons,
      swaps,
      msg: `Bubble Sort complete in ${comparisons} comparisons and ${swaps} swaps! ✓`,
    });
    return frames;
  }

  if (algo === 'merge') {
    const mergeSort = (l: number, r: number) => {
      if (l >= r) return;
      const m = l + Math.floor((r - l) / 2);
      mergeSort(l, m);
      mergeSort(m + 1, r);

      const left = a.slice(l, m + 1);
      const right = a.slice(m + 1, r + 1);
      let i = 0;
      let j = 0;
      let k = l;
      while (i < left.length && j < right.length) {
        comparisons++;
        const pickLeft = left[i] <= right[j];
        const chosen = pickLeft ? left[i++] : right[j++];
        a[k] = chosen;
        swaps++;
        frames.push({
          bars: [...a],
          active: [k],
          sorted: l === 0 && r === a.length - 1 ? Array.from({ length: k - l + 1 }, (_, x) => l + x) : [],
          comparisons,
          swaps,
          msg: `Merging [${l}..${m}] & [${m + 1}..${r}]: placed ${chosen} at index ${k}.`,
        });
        k++;
      }
      while (i < left.length) {
        a[k] = left[i++];
        swaps++;
        frames.push({
          bars: [...a],
          active: [k],
          sorted: l === 0 && r === a.length - 1 ? Array.from({ length: k - l + 1 }, (_, x) => l + x) : [],
          comparisons,
          swaps,
          msg: `Copying remaining left element ${a[k]} into index ${k}.`,
        });
        k++;
      }
      while (j < right.length) {
        a[k] = right[j++];
        swaps++;
        frames.push({
          bars: [...a],
          active: [k],
          sorted: l === 0 && r === a.length - 1 ? Array.from({ length: k - l + 1 }, (_, x) => l + x) : [],
          comparisons,
          swaps,
          msg: `Copying remaining right element ${a[k]} into index ${k}.`,
        });
        k++;
      }
    };
    mergeSort(0, a.length - 1);
    frames.push({
      bars: [...a],
      active: [],
      sorted: a.map((_, idx) => idx),
      comparisons,
      swaps,
      msg: `Merge Sort complete in ${comparisons} comparisons and ${swaps} array writes! ✓`,
    });
    return frames;
  }

  // Quick Sort (Lomuto partition)
  const settled = new Set<number>();
  const quickSort = (l: number, r: number) => {
    if (l > r) return;
    if (l === r) {
      settled.add(l);
      return;
    }
    const pivotVal = a[r];
    let i = l;
    frames.push({
      bars: [...a],
      active: [r],
      sorted: [...settled],
      pivot: r,
      comparisons,
      swaps,
      msg: `Picked pivot ${pivotVal} at index ${r} for range [${l}..${r}].`,
    });
    for (let j = l; j < r; j++) {
      comparisons++;
      frames.push({
        bars: [...a],
        active: [j, i],
        sorted: [...settled],
        pivot: r,
        comparisons,
        swaps,
        msg: `Comparing a[${j}] = ${a[j]} with pivot ${pivotVal}.`,
      });
      if (a[j] < pivotVal) {
        if (i !== j) {
          [a[i], a[j]] = [a[j], a[i]];
          swaps++;
          frames.push({
            bars: [...a],
            active: [i, j],
            sorted: [...settled],
            pivot: r,
            comparisons,
            swaps,
            msg: `Swapped smaller value ${a[i]} into index ${i}.`,
          });
        }
        i++;
      }
    }
    if (i !== r) {
      [a[i], a[r]] = [a[r], a[i]];
      swaps++;
    }
    settled.add(i);
    frames.push({
      bars: [...a],
      active: [i],
      sorted: [...settled],
      pivot: i,
      comparisons,
      swaps,
      msg: `Pivot ${pivotVal} settled at final sorted index ${i}.`,
    });
    quickSort(l, i - 1);
    quickSort(i + 1, r);
  };
  quickSort(0, a.length - 1);
  frames.push({
    bars: [...a],
    active: [],
    sorted: a.map((_, idx) => idx),
    comparisons,
    swaps,
    msg: `Quick Sort complete in ${comparisons} comparisons and ${swaps} swaps! ✓`,
  });
  return frames;
}

export function generateSearchFrames(
  algo: SearchAlgorithm,
  arr: number[],
  target: number
): SearchFrame[] {
  const frames: SearchFrame[] = [];
  if (algo === 'linear') {
    for (let i = 0; i < arr.length; i++) {
      const comps = i + 1;
      if (arr[i] === target) {
        frames.push({
          probe: i,
          found: i,
          comparisons: comps,
          msg: `Linear Search checked index ${i} (${arr[i]} == ${target}) — Found in ${comps} comparison(s)! ✓`,
        });
        return frames;
      }
      frames.push({
        probe: i,
        found: null,
        comparisons: comps,
        msg: `Linear Search checked index ${i}: ${arr[i]} != ${target} → advance to index ${i + 1}.`,
      });
    }
    frames.push({
      probe: null,
      found: null,
      comparisons: arr.length,
      msg: `Linear Search scanned all ${arr.length} elements — ${target} not found (-1).`,
    });
    return frames;
  }

  // Binary Search
  let l = 0;
  let r = arr.length - 1;
  let comps = 0;
  while (l <= r) {
    const mid = l + Math.floor((r - l) / 2);
    comps++;
    if (arr[mid] === target) {
      frames.push({
        probe: mid,
        found: mid,
        low: l,
        high: r,
        comparisons: comps,
        msg: `Binary Search checked mid=${mid} (${arr[mid]} == ${target}) — Found in ${comps} comparison(s)! ✓`,
      });
      return frames;
    }
    if (arr[mid] < target) {
      frames.push({
        probe: mid,
        found: null,
        low: l,
        high: r,
        comparisons: comps,
        msg: `Checked mid=${mid} (${arr[mid]} < ${target}) → discard left half, search [${mid + 1}..${r}].`,
      });
      l = mid + 1;
    } else {
      frames.push({
        probe: mid,
        found: null,
        low: l,
        high: r,
        comparisons: comps,
        msg: `Checked mid=${mid} (${arr[mid]} > ${target}) → discard right half, search [${l}..${mid - 1}].`,
      });
      r = mid - 1;
    }
  }
  frames.push({
    probe: null,
    found: null,
    comparisons: comps,
    msg: `Binary Search finished after ${comps} comparisons — ${target} not found (-1).`,
  });
  return frames;
}
