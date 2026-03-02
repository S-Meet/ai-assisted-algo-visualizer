import React, { useState, useEffect, useRef } from 'react';
import { SortState, createInitialState, SortGenerator } from '../algorithms/types';
import { bubbleSort } from '../algorithms/bubbleSort';
import { selectionSort } from '../algorithms/selectionSort';
import { insertionSort } from '../algorithms/insertionSort';
import { mergeSort } from '../algorithms/mergeSort';
import { quickSort } from '../algorithms/quickSort';
import { Play, Pause, RotateCcw, Shuffle, Settings2 } from 'lucide-react';

const ALGORITHMS: Record<string, (state: SortState) => SortGenerator> = {
  'BUBBLE_SORT': bubbleSort,
  'SELECTION_SORT': selectionSort,
  'INSERTION_SORT': insertionSort,
  'MERGE_SORT': mergeSort,
  'QUICK_SORT': quickSort
};

export default function SortingVisualizer({ user }: { user: any }) {
  const [arraySize, setArraySize] = useState(30);
  const [speed, setSpeed] = useState(50);
  const [algorithm, setAlgorithm] = useState('BUBBLE_SORT');
  const [state, setState] = useState<SortState>(createInitialState([]));
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  
  const generatorRef = useRef<SortGenerator | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  const generateArray = () => {
    const arr = Array.from({ length: arraySize }, () => Math.floor(Math.random() * 100) + 10);
    setState(createInitialState(arr));
    setIsFinished(false);
    setIsPlaying(false);
    generatorRef.current = null;
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  useEffect(() => {
    generateArray();
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [arraySize, algorithm]);

  const saveProgress = async (timeMs: number) => {
    try {
      await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          algorithm,
          comparisons: state.comparisons,
          swaps: state.swaps,
          timeMs
        })
      });
    } catch (err) {
      console.error('Failed to save progress', err);
    }
  };

  const step = () => {
    if (!generatorRef.current) {
      generatorRef.current = ALGORITHMS[algorithm](state);
      startTimeRef.current = performance.now();
    }

    const { value, done } = generatorRef.current.next();

    if (done) {
      setIsPlaying(false);
      setIsFinished(true);
      const timeMs = Math.round(performance.now() - startTimeRef.current);
      saveProgress(timeMs);
      return;
    }

    if (value) {
      setState(value);
    }

    if (isPlaying) {
      timerRef.current = setTimeout(step, 100 - speed);
    }
  };

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setTimeout(step, 100 - speed);
    } else if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isPlaying, speed]);

  const handlePlayPause = () => {
    if (isFinished) generateArray();
    setIsPlaying(!isPlaying);
  };

  const getColor = (elState: string) => {
    switch (elState) {
      case 'comparing': return '#eab308'; // yellow-500
      case 'swapping': return '#ef4444'; // red-500
      case 'sorted': return '#22c55e'; // green-500
      default: return '#3b82f6'; // blue-500
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full">
      {/* Controls Sidebar */}
      <div className="glass-panel p-6 w-full lg:w-80 flex flex-col gap-8 shrink-0">
        <div>
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Settings2 size={20} className="text-blue-400" />
            Configuration
          </h2>
          
          <div className="space-y-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-white/70">Algorithm</label>
              <select 
                value={algorithm} 
                onChange={e => setAlgorithm(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                disabled={isPlaying}
              >
                {Object.keys(ALGORITHMS).map(alg => (
                  <option key={alg} value={alg} className="bg-zinc-900">{alg.replace('_', ' ')}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-white/70 flex justify-between">
                <span>Array Size</span>
                <span className="text-blue-400 font-mono">{arraySize}</span>
              </label>
              <input 
                type="range" 
                min="10" max="100" 
                value={arraySize}
                onChange={e => setArraySize(Number(e.target.value))}
                disabled={isPlaying}
                className="w-full accent-blue-500"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-white/70 flex justify-between">
                <span>Speed</span>
                <span className="text-blue-400 font-mono">{speed}%</span>
              </label>
              <input 
                type="range" 
                min="1" max="100" 
                value={speed}
                onChange={e => setSpeed(Number(e.target.value))}
                className="w-full accent-blue-500"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 mt-auto">
          <button 
            onClick={handlePlayPause} 
            className={`interactive-btn flex items-center justify-center gap-2 py-3 rounded-xl font-semibold ${isPlaying ? 'bg-amber-500/20 text-amber-500 border border-amber-500/50' : isFinished ? 'bg-green-500/20 text-green-500 border border-green-500/50' : 'bg-blue-600 hover:bg-blue-500 text-white'}`}
          >
            {isPlaying ? <><Pause size={20} /> Pause</> : isFinished ? <><RotateCcw size={20} /> Restart</> : <><Play size={20} /> Start Execution</>}
          </button>
          
          <button 
            onClick={generateArray} 
            disabled={isPlaying}
            className="interactive-btn flex items-center justify-center gap-2 py-3 rounded-xl font-medium bg-white/5 hover:bg-white/10 border border-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <Shuffle size={18} />
            Generate New Data
          </button>
        </div>

        <div className="pt-6 border-t border-white/10">
          <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-3">Live Telemetry</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/5 rounded-lg p-3 border border-white/5">
              <div className="text-xs text-white/50 mb-1">Comparisons</div>
              <div className="text-xl font-mono font-semibold text-yellow-400">{state.comparisons}</div>
            </div>
            <div className="bg-white/5 rounded-lg p-3 border border-white/5">
              <div className="text-xs text-white/50 mb-1">Swaps</div>
              <div className="text-xl font-mono font-semibold text-red-400">{state.swaps}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Visualization Canvas */}
      <div className="glass-panel flex-1 p-6 flex flex-col items-center justify-end relative overflow-hidden min-h-[500px]">
        {isFinished && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="bg-zinc-900 border border-green-500/30 p-8 rounded-2xl shadow-2xl flex flex-col items-center text-center max-w-sm">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
                <div className="w-8 h-8 bg-green-500 rounded-full animate-pulse"></div>
              </div>
              <h2 className="text-2xl font-bold mb-2">Execution Complete</h2>
              <p className="text-white/60 mb-6">Algorithm finished in {state.comparisons} comparisons and {state.swaps} swaps.</p>
              <button onClick={generateArray} className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-lg font-medium transition-colors">
                Reset Canvas
              </button>
            </div>
          </div>
        )}

        <div className="flex items-end justify-center w-full h-full gap-[2px] z-0 px-4">
          {state.array.map((el, idx) => (
            <div 
              key={idx}
              className="w-full rounded-t-sm transition-all duration-150"
              style={{
                height: `${(el.value / 110) * 100}%`,
                backgroundColor: getColor(el.state),
                opacity: el.state === 'default' ? 0.8 : 1,
              }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
