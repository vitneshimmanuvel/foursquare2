
import React from 'react';
import { TimelineStep } from '../types';

const Dashboard: React.FC<{ onNavigate: (v: any) => void }> = () => {
  const steps: TimelineStep[] = [
    { label: 'Conceptualization', status: 'completed', date: 'Oct 12' },
    { label: '3D AI Design Preview', status: 'completed', date: 'Oct 20' },
    { label: 'Material Selection', status: 'current', date: 'Ongoing' },
    { label: 'Execution Start', status: 'upcoming', date: 'Nov 05' },
    { label: 'Final Delivery', status: 'upcoming', date: 'Dec 15' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row gap-8 mb-12">
        <div className="flex-grow">
          <h2 className="text-4xl font-serif mb-2">Project: <span className="italic">Skyline Penthouse</span></h2>
          <p className="text-gray-500 text-sm tracking-widest uppercase">Member ID: FSI-8829-X</p>
        </div>
        <div className="bg-[#0d0d0d] p-6 border border-white/10 flex gap-12">
          <div>
            <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold block mb-1">Current Phase</span>
            <span className="text-[#d4af37] font-bold">Material Selection</span>
          </div>
          <div>
            <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold block mb-1">Estimated Value</span>
            <span className="text-white font-bold">$45,000.00</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Timeline */}
        <div className="lg:col-span-2 bg-[#0d0d0d] border border-white/10 p-8">
          <h3 className="text-lg font-bold mb-8 uppercase tracking-widest">Project Progress</h3>
          <div className="space-y-8">
            {steps.map((step, idx) => (
              <div key={idx} className="flex gap-6 relative">
                {idx !== steps.length - 1 && (
                  <div className={`absolute left-4 top-8 w-px h-8 ${step.status === 'completed' ? 'bg-[#d4af37]' : 'bg-white/10'}`} />
                )}
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center z-10 bg-[#0d0d0d] transition-colors
                  ${step.status === 'completed' ? 'border-[#d4af37] text-[#d4af37]' : step.status === 'current' ? 'border-white text-white' : 'border-white/10 text-white/10'}`}>
                  {step.status === 'completed' ? '✓' : idx + 1}
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start">
                    <h4 className={`text-sm font-bold uppercase tracking-widest ${step.status === 'upcoming' ? 'text-white/20' : 'text-white'}`}>
                      {step.label}
                    </h4>
                    <span className="text-[10px] text-gray-500">{step.date}</span>
                  </div>
                  {step.status === 'current' && (
                    <div className="mt-4 p-4 bg-white/5 border-l-2 border-[#d4af37]">
                      <p className="text-xs text-gray-400">Action Required: Approve the marble selection for the master kitchen island.</p>
                      <button className="mt-3 text-[10px] uppercase tracking-widest font-bold text-[#d4af37] hover:text-white transition-colors">Review Selection →</button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <div className="bg-[#0d0d0d] border border-white/10 p-8">
            <h3 className="text-lg font-bold mb-6 uppercase tracking-widest">Designer Log</h3>
            <div className="space-y-4">
              <div className="p-4 bg-white/5 rounded">
                <p className="text-xs italic text-gray-400">"The natural light study suggests moving the sectional 15 degrees towards the window for optimal sunset viewing."</p>
                <div className="mt-2 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-gray-700" />
                  <span className="text-[10px] font-bold">Julian, Lead Designer</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#d4af37]/20 to-transparent border border-[#d4af37]/30 p-8">
            <h3 className="text-lg font-bold mb-4 uppercase tracking-widest">Premium Care</h3>
            <p className="text-xs text-gray-400 mb-6">Your 10-year platinum warranty is active for all modular installations.</p>
            <button className="w-full py-3 bg-[#d4af37] text-black font-bold text-[10px] uppercase tracking-widest hover:bg-white transition-colors">
              Request On-site Inspection
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
