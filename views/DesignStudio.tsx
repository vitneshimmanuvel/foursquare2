
import React, { useState, useRef, useEffect } from 'react';
import { AppView, DesignState, Hotspot, MaterialOption } from '../types';

const WALL_MATERIALS: MaterialOption[] = [
  { id: 'alabaster', name: 'Alabaster White', color: '#f2f0e6', textureUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2400' },
  { id: 'taupe', name: 'Desert Taupe', color: '#a69d8d', textureUrl: 'https://images.unsplash.com/photo-1615873968403-89e068629275?auto=format&fit=crop&q=80&w=2400' },
  { id: 'charcoal', name: 'Charcoal Slate', color: '#36393e', textureUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2400' },
];

const FLOOR_MATERIALS: MaterialOption[] = [
  { id: 'oak', name: 'Natural Oak', color: '#c3a38a', textureUrl: '' },
  { id: 'walnut', name: 'Deep Walnut', color: '#5d4037', textureUrl: '' },
  { id: 'concrete', name: 'Polished Concrete', color: '#9e9e9e', textureUrl: '' },
];

const CABINET_MATERIALS: MaterialOption[] = [
  { id: 'matte-black', name: 'Matte Onyx', color: '#1a1a1a', textureUrl: '' },
  { id: 'brushed-gold', name: 'Brushed Brass', color: '#d4af37', textureUrl: '' },
  { id: 'sage', name: 'Sage Leaf', color: '#828e82', textureUrl: '' },
];

const HOTSPOTS: Hotspot[] = [
  {
    id: 'upper-lift-cabinet',
    label: 'Electronic Lift Cabinet',
    description: 'Precision-engineered motorized door system that glides vertically to reveal a meticulously organized interior with integrated warmth-adjustable LED lighting.',
    x: 35,
    y: 35,
    interiorImage: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&q=80&w=1200',
    specs: [
      { label: 'Mechanism', value: 'Servo-Drive Electronic' },
      { label: 'Material', value: 'Carbonized Oak' },
      { label: 'Illumination', value: '3000K-5000K Smart LED' }
    ]
  },
  {
    id: 'deep-drawer-system',
    label: 'Deep Storage Architecture',
    description: 'Ultra-wide drawer configuration featuring high-load capacity runners and bespoke magnetic organization systems for professional culinary tools.',
    x: 52,
    y: 72,
    interiorImage: 'https://images.unsplash.com/photo-1588854333355-33d78036eeaf?auto=format&fit=crop&q=80&w=1200',
    specs: [
      { label: 'Capacity', value: '70kg dynamic load' },
      { label: 'Hardware', value: 'Legrabox Pure' },
      { label: 'Organization', value: 'Ambiamagnet Inserts' }
    ]
  },
];

const DesignStudio: React.FC<{ onNavigate: (v: AppView) => void }> = ({ onNavigate }) => {
  const [state, setState] = useState<DesignState>({
    activeHotspotId: null,
    activeMaterial: 'minimal',
    wallMaterial: 'alabaster',
    floorMaterial: 'oak',
    furnitureMaterial: 'matte-black',
    currentRotation: 0,
    zoomLevel: 1,
    isZoomed: false,
    isCameraMode: false,
  });

  const [isDragging, setIsDragging] = useState(false);
  const [activeTab, setActiveTab] = useState<'walls' | 'floors' | 'cabinets'>('walls');
  const [stream, setStream] = useState<MediaStream | null>(null);
  const rotationRef = useRef(0);
  const startX = useRef(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (state.isCameraMode) {
      const startCamera = async () => {
        try {
          const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
          setStream(mediaStream);
          if (videoRef.current) videoRef.current.srcObject = mediaStream;
        } catch (err) {
          setState(p => ({ ...p, isCameraMode: false }));
        }
      };
      startCamera();
    } else if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    return () => stream?.getTracks().forEach(track => track.stop());
  }, [state.isCameraMode]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (state.isZoomed || state.isCameraMode) return;
    setIsDragging(true);
    startX.current = e.pageX;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || state.isZoomed || state.isCameraMode) return;
    const diff = e.pageX - startX.current;
    rotationRef.current += diff * 0.15;
    setState(prev => ({ ...prev, currentRotation: rotationRef.current }));
    startX.current = e.pageX;
  };

  const handleMouseUp = () => setIsDragging(false);

  const resetView = () => {
    rotationRef.current = 0;
    setState(prev => ({
      ...prev,
      currentRotation: 0,
      zoomLevel: 1,
      activeHotspotId: null,
      isZoomed: false,
      isCameraMode: false
    }));
  };

  // Simplified background mapping based on wall material
  const getBackgroundImage = () => {
    const wall = WALL_MATERIALS.find(m => m.id === state.wallMaterial);
    return wall?.textureUrl || WALL_MATERIALS[0].textureUrl;
  };

  const activeHotspot = HOTSPOTS.find(h => h.id === state.activeHotspotId);

  return (
    <div className="h-[calc(100vh-80px)] relative overflow-hidden bg-[#050505] select-none font-sans">
      {/* 360 Viewport */}
      <div 
        className={`w-full h-full relative transition-all duration-1000 ${state.isZoomed ? 'scale-110 blur-xl' : 'scale-100'}`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {!state.isCameraMode ? (
          <div 
            className="absolute inset-0 transition-transform duration-200 ease-out origin-center"
            style={{ 
              transform: `scale(${state.zoomLevel}) rotateY(${state.currentRotation}deg)`,
              backgroundImage: `url(${getBackgroundImage()})`,
              backgroundSize: '300% 100%', 
              backgroundPosition: 'center',
              filter: `sepia(${state.floorMaterial === 'oak' ? 0.2 : 0}) contrast(1.1)` 
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
          </div>
        ) : (
          <div className="absolute inset-0 bg-black">
            <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover opacity-80" />
          </div>
        )}

        {/* Hotspots */}
        {!state.isCameraMode && HOTSPOTS.map((hotspot) => {
          const rotationOffset = (state.currentRotation % 360) * 10;
          const displayX = hotspot.x + (rotationOffset / 100);
          const isVisible = Math.abs((displayX - 50)) < 42;

          return (
            <div 
              key={hotspot.id}
              className="absolute z-20 transition-all duration-500"
              style={{ left: `${displayX}%`, top: `${hotspot.y}%`, opacity: isVisible ? 1 : 0 }}
            >
              <button 
                onClick={() => setState(p => ({ ...p, activeHotspotId: hotspot.id, isZoomed: true }))}
                className="group flex flex-col items-center gap-3 transform hover:scale-110 transition-transform"
              >
                <div className="w-14 h-14 rounded-full bg-black/60 backdrop-blur-xl border border-[#d4af37] flex items-center justify-center shadow-2xl">
                   <div className="w-3 h-3 bg-[#d4af37] rounded-full animate-ping" />
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Interior Reveal Modal */}
      {state.activeHotspotId && activeHotspot && (
        <div 
          className="absolute inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-6 lg:p-20"
          onClick={() => setState(p => ({ ...p, activeHotspotId: null, isZoomed: false }))}
        >
          <div className="w-full h-full max-w-7xl bg-[#080808] border border-white/5 flex flex-col lg:flex-row relative overflow-hidden" onClick={e => e.stopPropagation()}>
            <button 
              onClick={() => setState(p => ({ ...p, activeHotspotId: null, isZoomed: false }))}
              className="absolute top-8 right-8 z-30 w-12 h-12 flex items-center justify-center rounded-full bg-white/5 hover:bg-[#d4af37] hover:text-black transition-all"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <div className="w-full lg:w-[60%] h-full relative">
              <img src={activeHotspot.interiorImage} className="w-full h-full object-cover" alt={activeHotspot.label} />
              <div className="absolute bottom-12 left-12">
                <h3 className="text-5xl font-serif text-white italic mb-4">{activeHotspot.label}</h3>
                <p className="text-gray-400 max-w-md">{activeHotspot.description}</p>
              </div>
            </div>
            <div className="w-full lg:w-[40%] p-12 bg-[#0a0a0a] border-l border-white/5 flex flex-col">
               <h4 className="text-[11px] uppercase tracking-[0.5em] font-bold text-white/30 mb-10">Technical Specifications</h4>
               <div className="space-y-8 flex-grow">
                 {activeHotspot.specs.map((spec, idx) => (
                   <div key={idx} className="flex flex-col border-b border-white/5 pb-4">
                     <span className="text-[10px] uppercase tracking-[0.3em] text-[#d4af37] font-bold">{spec.label}</span>
                     <span className="text-xl text-white font-serif italic">{spec.value}</span>
                   </div>
                 ))}
               </div>
               <button className="w-full bg-[#d4af37] text-black py-6 font-bold text-xs uppercase tracking-[0.4em] mt-10">Request Configuration</button>
            </div>
          </div>
        </div>
      )}

      {/* Surface Customizer HUD */}
      <div className={`absolute bottom-10 left-10 right-10 flex flex-col lg:flex-row justify-between items-end gap-10 transition-all duration-1000 ${state.isZoomed ? 'opacity-0 translate-y-32' : 'opacity-100'}`}>
        
        {/* Material Selection Panel */}
        <div className="w-full lg:w-96 bg-black/90 backdrop-blur-3xl border border-white/10 p-8 shadow-2xl">
          <div className="flex gap-6 border-b border-white/10 mb-8 pb-2">
            {(['walls', 'floors', 'cabinets'] as const).map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-[10px] uppercase tracking-[0.3em] font-bold transition-all ${activeTab === tab ? 'text-[#d4af37]' : 'text-white/30 hover:text-white'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-6">
            {(activeTab === 'walls' ? WALL_MATERIALS : activeTab === 'floors' ? FLOOR_MATERIALS : CABINET_MATERIALS).map((option) => (
              <button
                key={option.id}
                onClick={() => setState(p => ({ 
                  ...p, 
                  [activeTab === 'walls' ? 'wallMaterial' : activeTab === 'floors' ? 'floorMaterial' : 'furnitureMaterial']: option.id 
                }))}
                className="flex flex-col items-center gap-3 group"
              >
                <div 
                  className={`w-12 h-12 rounded-full border-2 transition-all ${
                    (activeTab === 'walls' ? state.wallMaterial : activeTab === 'floors' ? state.floorMaterial : state.furnitureMaterial) === option.id 
                    ? 'border-[#d4af37] scale-110 shadow-[0_0_15px_#d4af37]' 
                    : 'border-transparent opacity-40 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: option.color }}
                />
                <span className="text-[8px] uppercase tracking-widest text-white/40 text-center font-bold">{option.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Viewport Controls */}
        <div className="flex gap-6">
          <div className="flex flex-col gap-4">
             <button 
              onClick={() => setState(p => ({ ...p, zoomLevel: Math.min(p.zoomLevel + 0.4, 3) }))}
              className="w-16 h-16 bg-black/80 backdrop-blur-3xl border border-white/10 flex items-center justify-center hover:border-[#d4af37] transition-all text-white/40"
             >
               <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
             </button>
             <button 
              onClick={() => setState(p => ({ ...p, zoomLevel: Math.max(p.zoomLevel - 0.4, 1) }))}
              className="w-16 h-16 bg-black/80 backdrop-blur-3xl border border-white/10 flex items-center justify-center hover:border-[#d4af37] transition-all text-white/40"
             >
               <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M18 12H6" /></svg>
             </button>
          </div>
          <button 
            onClick={() => setState(p => ({ ...p, isCameraMode: !p.isCameraMode }))}
            className={`w-20 bg-black/80 backdrop-blur-3xl border border-white/10 flex flex-col items-center justify-center gap-4 transition-all hover:border-[#d4af37] ${state.isCameraMode ? 'border-[#d4af37]' : 'text-white/20'}`}
          >
            <svg className={`w-10 h-10 ${state.isCameraMode ? 'text-[#d4af37]' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
            </svg>
            <span className="[writing-mode:vertical-lr] text-[9px] uppercase tracking-[0.5em] font-bold">Live AR</span>
          </button>
          <button 
            onClick={resetView}
            className="w-16 h-auto bg-[#d4af37] text-black flex flex-col items-center justify-center hover:bg-white transition-all p-4"
          >
             <svg className="w-6 h-6 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
             <span className="[writing-mode:vertical-lr] text-[9px] font-bold uppercase tracking-[0.3em]">Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DesignStudio;
