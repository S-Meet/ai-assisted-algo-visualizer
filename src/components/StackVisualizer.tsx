import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, Eye, RotateCcw } from 'lucide-react';

export default function StackVisualizer({ user }: { user: any }) {
  const [stack, setStack] = useState<number[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [message, setMessage] = useState('Stack initialized.');
  const [highlightIndex, setHighlightIndex] = useState<number | null>(null);

  const handlePush = () => {
    if (!inputValue) {
      setMessage('Please enter a value to push.');
      return;
    }
    if (stack.length >= 10) {
      setMessage('Stack Overflow! Maximum capacity reached (10).');
      return;
    }
    
    const val = parseInt(inputValue, 10);
    if (isNaN(val)) {
      setMessage('Invalid input. Please enter a number.');
      return;
    }

    setStack(prev => [...prev, val]);
    setMessage(`Pushed ${val} onto the stack.`);
    setInputValue('');
  };

  const handlePop = () => {
    if (stack.length === 0) {
      setMessage('Stack Underflow! The stack is empty.');
      return;
    }
    
    const val = stack[stack.length - 1];
    setHighlightIndex(stack.length - 1);
    setMessage(`Popping ${val} from the stack...`);
    
    setTimeout(() => {
      setStack(prev => prev.slice(0, -1));
      setHighlightIndex(null);
      setMessage(`Popped ${val} from the stack.`);
    }, 600);
  };

  const handlePeek = () => {
    if (stack.length === 0) {
      setMessage('Stack is empty. Nothing to peek.');
      return;
    }
    
    const val = stack[stack.length - 1];
    setHighlightIndex(stack.length - 1);
    setMessage(`Peek: Top element is ${val}.`);
    
    setTimeout(() => {
      setHighlightIndex(null);
    }, 1000);
  };

  const handleReset = () => {
    setStack([]);
    setMessage('Stack reset.');
    setHighlightIndex(null);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full">
      {/* Controls Sidebar */}
      <div className="glass-panel p-6 w-full lg:w-80 flex flex-col gap-8 shrink-0">
        <div>
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Layers size={20} className="text-purple-400" />
            Stack Operations
          </h2>
          
          <div className="space-y-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-white/70">Value to Push</label>
              <div className="flex gap-2">
                <input 
                  type="number" 
                  value={inputValue}
                  onChange={e => setInputValue(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handlePush()}
                  className="bg-white/5 border border-white/10 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-purple-500 outline-none transition-all flex-1"
                  placeholder="e.g. 42"
                />
                <button 
                  onClick={handlePush}
                  className="interactive-btn bg-purple-600 hover:bg-purple-500 text-white px-4 rounded-lg flex items-center justify-center transition-colors"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 mt-auto">
          <button 
            onClick={handlePop} 
            disabled={stack.length === 0 || highlightIndex !== null}
            className="interactive-btn flex items-center justify-center gap-2 py-3 rounded-xl font-medium bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <Minus size={18} />
            Pop (Remove Top)
          </button>
          
          <button 
            onClick={handlePeek} 
            disabled={stack.length === 0 || highlightIndex !== null}
            className="interactive-btn flex items-center justify-center gap-2 py-3 rounded-xl font-medium bg-blue-500/20 text-blue-400 border border-blue-500/30 hover:bg-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <Eye size={18} />
            Peek (View Top)
          </button>

          <button 
            onClick={handleReset} 
            className="interactive-btn flex items-center justify-center gap-2 py-3 rounded-xl font-medium bg-white/5 hover:bg-white/10 border border-white/10 transition-all mt-4"
          >
            <RotateCcw size={18} />
            Reset Stack
          </button>
        </div>

        <div className="pt-6 border-t border-white/10">
          <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-3">System Status</h3>
          <div className="bg-white/5 rounded-lg p-3 border border-white/5 text-sm text-white/80 min-h-[60px] flex items-center">
            {message}
          </div>
          <div className="mt-4 flex justify-between text-xs text-white/50">
            <span>Size: {stack.length} / 10</span>
            <span>{stack.length === 0 ? 'Empty' : stack.length === 10 ? 'Full' : 'Active'}</span>
          </div>
        </div>
      </div>

      {/* Visualization Canvas */}
      <div className="glass-panel flex-1 p-6 flex flex-col items-center justify-center relative overflow-hidden min-h-[500px]">
        
        <div className="w-64 h-[400px] border-b-4 border-x-4 border-white/20 rounded-b-xl relative flex flex-col justify-end p-2 bg-black/20">
          {stack.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center text-white/20 font-mono text-xl">
              EMPTY
            </div>
          )}
          
          <div className="flex flex-col-reverse gap-2 w-full">
            <AnimatePresence>
              {stack.map((item, index) => (
                <motion.div
                  key={`${index}-${item}`}
                  initial={{ opacity: 0, y: -50, scale: 0.9 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0, 
                    scale: 1,
                    backgroundColor: highlightIndex === index ? '#a855f7' : '#3b82f6', // purple-500 : blue-500
                    boxShadow: highlightIndex === index ? '0 0 20px rgba(168, 85, 247, 0.5)' : 'none'
                  }}
                  exit={{ opacity: 0, y: -50, scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="w-full h-12 rounded-lg flex items-center justify-center font-mono text-lg font-bold shadow-lg relative"
                >
                  {item}
                  {index === stack.length - 1 && (
                    <motion.div 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="absolute -right-16 text-xs font-mono text-purple-400 flex items-center gap-1"
                    >
                      <span className="w-4 h-[1px] bg-purple-400"></span> TOP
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

import { Layers } from 'lucide-react';
