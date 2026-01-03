
import React from 'react';
import { AppView } from '../types';

interface HomeProps {
  onNavigate: (view: AppView) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-60 scale-105"
            alt="Luxury Interior"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-2xl">
            <span className="text-[#d4af37] uppercase tracking-[0.4em] text-xs font-bold mb-6 block">
              Redefining Modern Luxury
            </span>
            <h1 className="text-6xl md:text-8xl font-serif mb-8 leading-tight">
              Transforming <br />
              <span className="italic">Spaces</span> into <br />
              Experiences.
            </h1>
            <p className="text-gray-300 text-lg mb-10 max-w-lg leading-relaxed font-light">
              From Concept to Completion — Premium Smart Designs With AI-Enhanced Visualization for the Discerning Visionary.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => onNavigate(AppView.STUDIO_360)}
                className="bg-[#d4af37] text-black px-10 py-4 font-bold tracking-widest uppercase hover:bg-white transition-all flex items-center gap-3"
              >
                Launch 360° Studio
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <button 
                onClick={() => onNavigate(AppView.AI_ASSISTANT)}
                className="border border-white/20 bg-white/5 backdrop-blur-sm text-white px-10 py-4 font-bold tracking-widest uppercase hover:bg-white/10 transition-all"
              >
                AI Design Preview
              </button>
            </div>
          </div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-0 right-0 hidden lg:flex bg-[#0a0a0a] p-10 gap-16 border-l border-t border-white/10">
          <div>
            <div className="text-3xl font-serif text-[#d4af37]">500+</div>
            <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Residences</div>
          </div>
          <div>
            <div className="text-3xl font-serif text-[#d4af37]">AI-3D</div>
            <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Real-time Previews</div>
          </div>
          <div>
            <div className="text-3xl font-serif text-[#d4af37]">10YR</div>
            <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Warranty</div>
          </div>
        </div>
      </section>

      {/* Feature Showcase */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="p-8 border border-white/5 hover:border-[#d4af37]/30 transition-colors bg-[#0d0d0d]">
            <div className="w-12 h-12 mb-6 text-[#d4af37]">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
            </div>
            <h3 className="text-xl font-bold mb-4 uppercase tracking-widest">Smart Space Planner</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Proprietary AI analytics suggest optimal furniture & décor placement based on spatial dynamics and lifestyle flow.
            </p>
          </div>
          <div className="p-8 border border-white/5 hover:border-[#d4af37]/30 transition-colors bg-[#0d0d0d]">
            <div className="w-12 h-12 mb-6 text-[#d4af37]">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2 1m-2-1l2 1m-2-1V7M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1m2 1l2-1m-2 1v-2.5" /></svg>
            </div>
            <h3 className="text-xl font-bold mb-4 uppercase tracking-widest">AI 3D Visualizer</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Instantly visualize interiors with customizable materials, lighting, and mood boards in high-fidelity 3D.
            </p>
          </div>
          <div className="p-8 border border-white/5 hover:border-[#d4af37]/30 transition-colors bg-[#0d0d0d]">
            <div className="w-12 h-12 mb-6 text-[#d4af37]">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            </div>
            <h3 className="text-xl font-bold mb-4 uppercase tracking-widest">End-to-End Precision</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Complete project management from demolition to decor, ensuring zero-compromise quality and transparency.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
