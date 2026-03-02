import React, { useEffect, useState } from 'react';
import { Activity, BookOpen, Play, Trophy, Clock, Target } from 'lucide-react';

export default function Dashboard({ user, onNavigate }: { user: any, onNavigate: (path: string) => void }) {
  const [stats, setStats] = useState<any[]>([]);
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    fetch(`/api/stats/${user.id}`)
      .then(res => res.json())
      .then(data => setStats(data.stats || []));
      
    fetch(`/api/progress/${user.id}`)
      .then(res => res.json())
      .then(data => setHistory(data.progress || []));
  }, [user.id]);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex justify-between items-end mb-10 pb-6 border-b border-white/10">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">Dashboard</h1>
          <p className="text-white/50">Welcome back, {user.username}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-4">
          <button 
            onClick={() => onNavigate('visualizer')} 
            className="interactive-btn glass-panel p-6 flex items-center justify-between group hover:bg-white/5"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play size={24} />
              </div>
              <div className="text-left">
                <h3 className="text-xl font-semibold">Launch Visualizer</h3>
                <p className="text-sm text-white/50">Sorting, Stack, and Queue</p>
              </div>
            </div>
          </button>

          <button 
            onClick={() => onNavigate('learning')} 
            className="interactive-btn glass-panel p-6 flex items-center justify-between group hover:bg-white/5"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <BookOpen size={24} />
              </div>
              <div className="text-left">
                <h3 className="text-xl font-semibold">Learning Center</h3>
                <p className="text-sm text-white/50">Study data structures & algorithms</p>
              </div>
            </div>
          </button>
        </div>

        {/* Stats */}
        <div className="lg:col-span-2 glass-panel p-6">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Trophy size={20} className="text-yellow-400" />
            Performance Stats
          </h2>
          
          {stats.length === 0 ? (
            <div className="h-40 flex items-center justify-center text-white/30 border border-white/5 rounded-xl border-dashed">
              No data recorded yet. Launch the visualizer to start!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4">
                  <div className="font-semibold text-lg mb-4">{stat.algorithm.replace('_', ' ')}</div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-white/50 flex items-center gap-2"><Activity size={14} /> Attempts</span>
                      <span className="font-mono">{stat.attempts}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-white/50 flex items-center gap-2"><Clock size={14} /> Best Time</span>
                      <span className="font-mono text-green-400">{stat.best_time}ms</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-white/50 flex items-center gap-2"><Target size={14} /> Min Comparisons</span>
                      <span className="font-mono text-blue-400">{stat.best_comparisons}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* History */}
        <div className="glass-panel p-6 flex flex-col">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Clock size={20} className="text-purple-400" />
            Recent Activity
          </h2>
          
          <div className="flex-1 overflow-y-auto pr-2 space-y-3">
            {history.length === 0 ? (
              <div className="h-40 flex items-center justify-center text-white/30 border border-white/5 rounded-xl border-dashed">
                No recent activity
              </div>
            ) : (
              history.slice(0, 10).map((log, i) => (
                <div key={i} className="bg-white/5 rounded-lg p-3 flex justify-between items-center border border-white/5">
                  <span className="font-medium text-sm">{log.algorithm.replace('_', ' ')}</span>
                  <span className="text-xs text-white/40 font-mono">
                    {new Date(log.completed_at).toLocaleDateString()}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
