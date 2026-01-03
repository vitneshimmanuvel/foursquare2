
import React, { useState } from 'react';
import { AppView } from './types';
import Home from './views/Home';
import DesignStudio from './views/DesignStudio';
import Dashboard from './views/Dashboard';
import AIAssistant from './views/AIAssistant';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);

  const renderView = () => {
    switch (currentView) {
      case AppView.HOME: return <Home onNavigate={setCurrentView} />;
      case AppView.STUDIO_360: return <DesignStudio onNavigate={setCurrentView} />;
      case AppView.DASHBOARD: return <Dashboard onNavigate={setCurrentView} />;
      case AppView.AI_ASSISTANT: return <AIAssistant onNavigate={setCurrentView} />;
      default: return <Home onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col">
      {/* Persistent Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => setCurrentView(AppView.HOME)}
          >
            <div className="w-10 h-10 border-2 border-[#d4af37] rotate-45 flex items-center justify-center transition-transform group-hover:rotate-90">
              <div className="w-6 h-6 bg-[#d4af37] -rotate-45" />
            </div>
            <span className="text-xl font-bold tracking-tighter gold-gradient">FOUR SQUARE</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-widest uppercase text-gray-400">
            {[
              { id: AppView.HOME, label: 'Experience' },
              { id: AppView.STUDIO_360, label: '360° Studio' },
              { id: AppView.DASHBOARD, label: 'Portal' },
              { id: AppView.AI_ASSISTANT, label: 'AI Design' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`transition-colors hover:text-[#d4af37] ${currentView === item.id ? 'text-[#d4af37]' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button 
            onClick={() => setCurrentView(AppView.AI_ASSISTANT)}
            className="bg-[#d4af37] text-black px-6 py-2.5 rounded-none font-bold text-xs tracking-widest uppercase hover:bg-white transition-colors"
          >
            Get Started
          </button>
        </div>
      </nav>

      <main className="flex-grow pt-20">
        {renderView()}
      </main>

      <footer className="bg-[#050505] border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <h3 className="text-2xl gold-gradient font-serif mb-4 italic">Designing Dreams, Defining Spaces</h3>
            <p className="text-gray-500 max-w-sm">
              Luxury end-to-end interior design solutions powered by the world's most advanced AI visualization technology.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Connect</h4>
            <ul className="space-y-2 text-gray-500 text-sm">
              <li className="hover:text-[#d4af37] cursor-pointer">Instagram</li>
              <li className="hover:text-[#d4af37] cursor-pointer">LinkedIn</li>
              <li className="hover:text-[#d4af37] cursor-pointer">Pinterest</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Legal</h4>
            <ul className="space-y-2 text-gray-500 text-sm">
              <li className="hover:text-[#d4af37] cursor-pointer">Privacy Policy</li>
              <li className="hover:text-[#d4af37] cursor-pointer">Terms of Service</li>
              <li className="hover:text-[#d4af37] cursor-pointer">Warranty</li>
            </ul>
          </div>
        </div>
        <div className="text-center mt-12 text-gray-600 text-[10px] tracking-widest uppercase">
          &copy; 2024 Four Square Interiors. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;
