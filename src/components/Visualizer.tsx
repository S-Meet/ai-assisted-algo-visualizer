import React, { useState } from 'react';
import SortingVisualizer from './SortingVisualizer';
import StackVisualizer from './StackVisualizer';
import QueueVisualizer from './QueueVisualizer';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, BarChart2, Layers, AlignLeft } from 'lucide-react';

export default function Visualizer({ user, onNavigate }: { user: any, onNavigate: (path: string) => void }) {
  const [activeTab, setActiveTab] = useState<'sorting' | 'stack' | 'queue'>('sorting');

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col">
      <header className="border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => onNavigate('dashboard')}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-xl font-semibold tracking-tight">Interactive Visualizer</h1>
          </div>
          
          <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
            <button
              onClick={() => setActiveTab('sorting')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'sorting' ? 'bg-white/10 text-white shadow-sm' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
            >
              <BarChart2 size={16} />
              Sorting
            </button>
            <button
              onClick={() => setActiveTab('stack')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'stack' ? 'bg-white/10 text-white shadow-sm' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
            >
              <Layers size={16} />
              Stack
            </button>
            <button
              onClick={() => setActiveTab('queue')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'queue' ? 'bg-white/10 text-white shadow-sm' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
            >
              <AlignLeft size={16} />
              Queue
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 flex flex-col">
        <AnimatePresence mode="wait">
          {activeTab === 'sorting' && (
            <motion.div 
              key="sorting"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex-1 flex flex-col"
            >
              <SortingVisualizer user={user} />
            </motion.div>
          )}
          {activeTab === 'stack' && (
            <motion.div 
              key="stack"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex-1 flex flex-col"
            >
              <StackVisualizer user={user} />
            </motion.div>
          )}
          {activeTab === 'queue' && (
            <motion.div 
              key="queue"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex-1 flex flex-col"
            >
              <QueueVisualizer user={user} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
