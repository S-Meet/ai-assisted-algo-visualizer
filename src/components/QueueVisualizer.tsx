import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, Eye, RotateCcw, AlignLeft } from 'lucide-react';

export default function QueueVisualizer({ user }: { user: any }) {
  const [queue, setQueue] = useState<number[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [message, setMessage] = useState('Queue initialized.');
  const [highlightIndex, setHighlightIndex] = useState<number | null>(null);

  const handleEnqueue = () => {
    if (!inputValue) {
      setMessage('Please enter a value to enqueue.');
      return;
    }
    if (queue.length >= 10) {
      setMessage('Queue Overflow! Maximum capacity reached (10).');
      return;
    }
    
    const val = parseInt(inputValue, 10);
    if (isNaN(val)) {
      setMessage('Invalid input. Please enter a number.');
      return;
    }

    setQueue(prev => [...prev, val]);
    setMessage(`Enqueued ${val} to the queue.`);
    setInputValue('');
  };

  const handleDequeue = () => {
    if (queue.length === 0) {
      setMessage('Queue Underflow! The queue is empty.');
      return;
    }
    
    const val = queue[0];
    setHighlightIndex(0);
    setMessage(`Dequeueing ${val} from the front...`);
    
    setTimeout(() => {
      setQueue(prev => prev.slice(1));
      setHighlightIndex(null);
      setMessage(`Dequeued ${val} from the queue.`);
    }, 600);
  };

  const handlePeek = () => {
    if (queue.length === 0) {
      setMessage('Queue is empty. Nothing to peek.');
      return;
    }
    
    const val = queue[0];
    setHighlightIndex(0);
    setMessage(`Peek: Front element is ${val}.`);
    
    setTimeout(() => {
      setHighlightIndex(null);
    }, 1000);
  };

  const handleReset = () => {
    setQueue([]);
    setMessage('Queue reset.');
    setHighlightIndex(null);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full">
      {/* Controls Sidebar */}
      <div className="glass-panel p-6 w-full lg:w-80 flex flex-col gap-8 shrink-0">
        <div>
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <AlignLeft size={20} className="text-emerald-400" />
            Queue Operations
          </h2>
          
          <div className="space-y-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-white/70">Value to Enqueue</label>
              <div className="flex gap-2">
                <input 
                  type="number" 
                  value={inputValue}
                  onChange={e => setInputValue(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleEnqueue()}
                  className="bg-white/5 border border-white/10 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all flex-1"
                  placeholder="e.g. 42"
                />
                <button 
                  onClick={handleEnqueue}
                  className="interactive-btn bg-emerald-600 hover:bg-emerald-500 text-white px-4 rounded-lg flex items-center justify-center transition-colors"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 mt-auto">
          <button 
            onClick={handleDequeue} 
            disabled={queue.length === 0 || highlightIndex !== null}
            className="interactive-btn flex items-center justify-center gap-2 py-3 rounded-xl font-medium bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <Minus size={18} />
            Dequeue (Remove Front)
          </button>
          
          <button 
            onClick={handlePeek} 
            disabled={queue.length === 0 || highlightIndex !== null}
            className="interactive-btn flex items-center justify-center gap-2 py-3 rounded-xl font-medium bg-blue-500/20 text-blue-400 border border-blue-500/30 hover:bg-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <Eye size={18} />
            Peek (View Front)
          </button>

          <button 
            onClick={handleReset} 
            className="interactive-btn flex items-center justify-center gap-2 py-3 rounded-xl font-medium bg-white/5 hover:bg-white/10 border border-white/10 transition-all mt-4"
          >
            <RotateCcw size={18} />
            Reset Queue
          </button>
        </div>

        <div className="pt-6 border-t border-white/10">
          <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-3">System Status</h3>
          <div className="bg-white/5 rounded-lg p-3 border border-white/5 text-sm text-white/80 min-h-[60px] flex items-center">
            {message}
          </div>
          <div className="mt-4 flex justify-between text-xs text-white/50">
            <span>Size: {queue.length} / 10</span>
            <span>{queue.length === 0 ? 'Empty' : queue.length === 10 ? 'Full' : 'Active'}</span>
          </div>
        </div>
      </div>

      {/* Visualization Canvas */}
      <div className="glass-panel flex-1 p-6 flex flex-col items-center justify-center relative overflow-hidden min-h-[500px]">
        
        <div className="w-full max-w-2xl h-32 border-y-4 border-white/20 rounded-xl relative flex items-center p-2 bg-black/20 overflow-x-auto">
          {queue.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center text-white/20 font-mono text-xl">
              EMPTY
            </div>
          )}
          
          <div className="flex gap-2 w-full">
            <AnimatePresence>
              {queue.map((item, index) => (
                <motion.div
                  key={`${index}-${item}`}
                  initial={{ opacity: 0, x: 50, scale: 0.9 }}
                  animate={{ 
                    opacity: 1, 
                    x: 0, 
                    scale: 1,
                    backgroundColor: highlightIndex === index ? '#10b981' : '#3b82f6', // emerald-500 : blue-500
                    boxShadow: highlightIndex === index ? '0 0 20px rgba(16, 185, 129, 0.5)' : 'none'
                  }}
                  exit={{ opacity: 0, x: -50, scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="w-20 h-20 shrink-0 rounded-lg flex items-center justify-center font-mono text-xl font-bold shadow-lg relative"
                >
                  {item}
                  {index === 0 && (
                    <motion.div 
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute -top-8 text-xs font-mono text-emerald-400 flex flex-col items-center gap-1"
                    >
                      FRONT <span className="w-[1px] h-4 bg-emerald-400"></span>
                    </motion.div>
                  )}
                  {index === queue.length - 1 && queue.length > 1 && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute -bottom-8 text-xs font-mono text-blue-400 flex flex-col items-center gap-1"
                    >
                      <span className="w-[1px] h-4 bg-blue-400"></span> REAR
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
