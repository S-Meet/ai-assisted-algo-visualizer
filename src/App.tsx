import React, { useState } from 'react';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import Visualizer from './components/Visualizer';
import Learning from './components/Learning';
import { LogOut, Activity } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [currentView, setCurrentView] = useState('auth');

  const handleLogin = (loggedInUser: any) => {
    setUser(loggedInUser);
    setCurrentView('dashboard');
  };

  const handleNavigate = (path: string) => {
    setCurrentView(path);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('auth');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-blue-500/30 selection:text-white">
      {user && currentView !== 'visualizer' && currentView !== 'learning' && (
        <header className="fixed top-0 w-full bg-black/50 backdrop-blur-md border-b border-white/10 z-50">
          <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
            <div className="flex items-center gap-2 font-bold tracking-tight text-lg">
              <Activity className="text-blue-500" />
              AlgoVisualizer
            </div>
            <div className="flex gap-4 items-center">
              <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-sm font-medium text-white/80">{user.username}</span>
              </div>
              <button 
                onClick={handleLogout} 
                className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/50 hover:text-white"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </header>
      )}
      
      <div className={user && currentView !== 'visualizer' && currentView !== 'learning' ? "pt-16" : ""}>
        {currentView === 'auth' && <Auth onLogin={handleLogin} />}
        {currentView === 'dashboard' && <Dashboard user={user} onNavigate={handleNavigate} />}
        {currentView === 'visualizer' && <Visualizer user={user} onNavigate={handleNavigate} />}
        {currentView === 'learning' && <Learning onNavigate={handleNavigate} />}
      </div>
    </div>
  );
}
