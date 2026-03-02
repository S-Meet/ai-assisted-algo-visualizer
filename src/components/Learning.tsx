import React from 'react';
import { ArrowLeft, BookOpen, Clock, Database, Code } from 'lucide-react';

const ALGORITHM_DATA = [
  {
    id: 'BUBBLE_SORT',
    name: 'Bubble Sort',
    type: 'Sorting',
    description: 'A simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order. The pass through the list is repeated until the list is sorted.',
    timeComplexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    useCases: 'Educational purposes, small datasets, nearly sorted data.'
  },
  {
    id: 'SELECTION_SORT',
    name: 'Selection Sort',
    type: 'Sorting',
    description: 'An in-place comparison sorting algorithm. It divides the input list into two parts: a sorted sublist of items which is built up from left to right at the front (left) of the list and a sublist of the remaining unsorted items that occupy the rest of the list.',
    timeComplexity: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    useCases: 'When memory write is a costly operation, small datasets.'
  },
  {
    id: 'INSERTION_SORT',
    name: 'Insertion Sort',
    type: 'Sorting',
    description: 'Builds the final sorted array one item at a time. It is much less efficient on large lists than more advanced algorithms such as quicksort, heapsort, or merge sort.',
    timeComplexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    useCases: 'Small datasets, mostly sorted data, online sorting (sorting data as it is received).'
  },
  {
    id: 'MERGE_SORT',
    name: 'Merge Sort',
    type: 'Sorting',
    description: 'An efficient, general-purpose, and comparison-based sorting algorithm. Most implementations produce a stable sort. It is a divide-and-conquer algorithm that was invented by John von Neumann in 1945.',
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
    spaceComplexity: 'O(n)',
    useCases: 'Large datasets, linked lists, external sorting, stable sorting required.'
  },
  {
    id: 'QUICK_SORT',
    name: 'Quick Sort',
    type: 'Sorting',
    description: 'An efficient, general-purpose sorting algorithm. Quicksort is a divide-and-conquer algorithm. It works by selecting a "pivot" element from the array and partitioning the other elements into two sub-arrays, according to whether they are less than or greater than the pivot.',
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)' },
    spaceComplexity: 'O(log n)',
    useCases: 'General purpose sorting, large datasets, embedded systems (in-place variant).'
  },
  {
    id: 'STACK',
    name: 'Stack',
    type: 'Data Structure',
    description: 'A linear data structure that follows the Last-In-First-Out (LIFO) principle. Elements are added (pushed) and removed (popped) from the same end, called the "top".',
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' },
    spaceComplexity: 'O(n)',
    useCases: 'Function call management, undo mechanisms, expression evaluation, backtracking algorithms.'
  },
  {
    id: 'QUEUE',
    name: 'Queue',
    type: 'Data Structure',
    description: 'A linear data structure that follows the First-In-First-Out (FIFO) principle. Elements are added (enqueued) at the "rear" and removed (dequeued) from the "front".',
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' },
    spaceComplexity: 'O(n)',
    useCases: 'Task scheduling, breadth-first search, buffering, handling asynchronous requests.'
  }
];

export default function Learning({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col">
      <header className="border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
          <button 
            onClick={() => onNavigate('dashboard')}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-semibold tracking-tight flex items-center gap-2">
            <BookOpen size={20} className="text-emerald-400" />
            Learning Center
          </h1>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ALGORITHM_DATA.map(algo => (
            <div key={algo.id} className="glass-panel p-6 flex flex-col relative overflow-hidden group hover:border-white/20 transition-colors">
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-2xl group-hover:from-emerald-500/20 transition-colors"></div>
              
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-bold tracking-tight">{algo.name}</h2>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/10 text-white/70">
                  {algo.type}
                </span>
              </div>
              
              <p className="text-sm text-white/60 leading-relaxed mb-6 flex-1">
                {algo.description}
              </p>
              
              <div className="space-y-4">
                <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                  <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Clock size={14} /> Time Complexity
                  </h3>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div>
                      <div className="text-white/40 text-xs mb-1">Best</div>
                      <div className="font-mono text-green-400">{algo.timeComplexity.best}</div>
                    </div>
                    <div>
                      <div className="text-white/40 text-xs mb-1">Average</div>
                      <div className="font-mono text-yellow-400">{algo.timeComplexity.average}</div>
                    </div>
                    <div>
                      <div className="text-white/40 text-xs mb-1">Worst</div>
                      <div className="font-mono text-red-400">{algo.timeComplexity.worst}</div>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                    <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-2 flex items-center gap-2">
                      <Database size={14} /> Space
                    </h3>
                    <div className="font-mono text-blue-400">{algo.spaceComplexity}</div>
                  </div>
                  
                  <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                    <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-2 flex items-center gap-2">
                      <Code size={14} /> Use Cases
                    </h3>
                    <div className="text-xs text-white/60 line-clamp-2" title={algo.useCases}>
                      {algo.useCases}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
