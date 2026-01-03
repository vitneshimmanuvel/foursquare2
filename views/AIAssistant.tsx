
import React, { useState, useRef, useEffect } from 'react';
import { AppView, Message } from '../types';
import { getDesignAdvice, generateDesignVisual, generateVideoWalkthrough, searchMaterials } from '../services/gemini';

const AIAssistant: React.FC<{ onNavigate: (v: any) => void }> = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Welcome to the Four Square AI Design Studio. I am your personal design curator. How can I help you visualize your dream space today?' }
  ]);
  const [input, setInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [genSize, setGenSize] = useState('1K');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsGenerating(true);

    try {
      // Logic: If prompt looks like an image request
      if (userMsg.toLowerCase().includes('generate') || userMsg.toLowerCase().includes('visualize') || userMsg.toLowerCase().includes('show me')) {
        const imageUrl = await generateDesignVisual(userMsg, aspectRatio, genSize);
        if (imageUrl) {
          setMessages(prev => [...prev, { 
            role: 'model', 
            text: 'I have conceptualized this design based on your preferences. Would you like me to animate this into a 3D walkthrough?',
            image: imageUrl
          }]);
        } else {
          setMessages(prev => [...prev, { role: 'model', text: 'I encountered an error while visualizing that. Could we try a different description?' }]);
        }
      } else if (userMsg.toLowerCase().includes('find') || userMsg.toLowerCase().includes('supplier') || userMsg.toLowerCase().includes('where to buy')) {
        const searchResult = await searchMaterials(userMsg);
        let text = searchResult.text;
        if (searchResult.sources.length > 0) {
          text += "\n\nSources Found:\n" + searchResult.sources.map(s => `• ${s.title}: ${s.uri}`).join('\n');
        }
        setMessages(prev => [...prev, { role: 'model', text }]);
      } else {
        const advice = await getDesignAdvice(userMsg);
        setMessages(prev => [...prev, { role: 'model', text: advice }]);
      }
    } catch (err) {
      setMessages(prev => [...prev, { role: 'model', text: 'My apologies, I am having trouble connecting to my design core right now.' }]);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleAnimate = async (imageUrl: string) => {
    setIsGenerating(true);
    const video = await generateVideoWalkthrough(imageUrl, "Slow cinematic camera sweep through the room");
    if (video) {
      setVideoUrl(video);
    }
    setIsGenerating(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col h-[calc(100vh-100px)]">
      <div className="flex gap-6 h-full overflow-hidden">
        
        {/* Chat Area */}
        <div className="flex-grow flex flex-col bg-[#0d0d0d] border border-white/10 rounded-lg overflow-hidden">
          <div className="p-6 border-b border-white/10 flex justify-between items-center">
            <div>
              <h2 className="text-xl font-serif">AI Design Assistant</h2>
              <p className="text-[10px] text-[#d4af37] uppercase tracking-widest font-bold">Powered by Gemini Pro Vision</p>
            </div>
            <div className="flex gap-2">
               <select 
                value={aspectRatio} 
                onChange={e => setAspectRatio(e.target.value)}
                className="bg-black border border-white/10 text-[10px] p-2 uppercase tracking-tighter"
               >
                 {['1:1', '4:3', '16:9', '9:16'].map(r => <option key={r} value={r}>{r}</option>)}
               </select>
               <select 
                value={genSize} 
                onChange={e => setGenSize(e.target.value)}
                className="bg-black border border-white/10 text-[10px] p-2 uppercase tracking-tighter"
               >
                 {['1K', '2K', '4K'].map(s => <option key={s} value={s}>{s}</option>)}
               </select>
            </div>
          </div>

          <div ref={scrollRef} className="flex-grow p-6 overflow-y-auto space-y-6 scrollbar-hide">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] ${msg.role === 'user' ? 'bg-[#d4af37] text-black' : 'bg-white/5 text-gray-200'} p-4 rounded-xl shadow-lg`}>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  {msg.image && (
                    <div className="mt-4 space-y-3">
                      <img src={msg.image} className="w-full rounded-lg shadow-xl" alt="AI Generated Interior" />
                      <button 
                        onClick={() => handleAnimate(msg.image!)}
                        disabled={isGenerating}
                        className="w-full py-2 bg-black/40 backdrop-blur-md border border-[#d4af37]/30 text-[10px] uppercase tracking-widest text-[#d4af37] hover:bg-[#d4af37] hover:text-black transition-all"
                      >
                        {isGenerating ? 'Synthesizing...' : 'Generate Veo Walkthrough'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isGenerating && (
              <div className="flex justify-start">
                <div className="bg-white/5 p-4 rounded-xl flex gap-2">
                  <div className="w-2 h-2 bg-[#d4af37] rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-[#d4af37] rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <div className="w-2 h-2 bg-[#d4af37] rounded-full animate-bounce [animation-delay:-0.3s]" />
                </div>
              </div>
            )}
          </div>

          <div className="p-6 border-t border-white/10 bg-black/40">
            <div className="flex gap-4">
              <input 
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder="Describe your vision (e.g., 'Generate a Japandi living room with gold accents')"
                className="flex-grow bg-white/5 border border-white/10 p-4 rounded text-sm focus:outline-none focus:border-[#d4af37] transition-colors"
              />
              <button 
                onClick={handleSend}
                className="bg-[#d4af37] text-black px-8 rounded font-bold uppercase text-xs tracking-widest hover:bg-white transition-colors"
              >
                Send
              </button>
            </div>
          </div>
        </div>

        {/* Video Preview Sidebar */}
        <div className="w-96 hidden xl:flex flex-col gap-6">
          <div className="bg-[#0d0d0d] border border-white/10 p-6 flex-grow flex flex-col">
            <h3 className="text-lg font-serif mb-4 italic">3D Cinematic Preview</h3>
            <div className="flex-grow bg-black rounded-lg border border-white/5 flex items-center justify-center overflow-hidden">
              {videoUrl ? (
                <video src={videoUrl} controls autoPlay loop className="w-full h-full object-contain" />
              ) : (
                <div className="text-center p-8">
                  <div className="w-16 h-16 border-2 border-dashed border-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest">No Active Walkthrough</p>
                  <p className="text-[10px] text-gray-700 mt-2">Generate a design visual first to enable Veo video walkthrough.</p>
                </div>
              )}
            </div>
          </div>
          
          <div className="bg-[#d4af37] p-6 text-black">
             <h4 className="font-bold uppercase text-[10px] tracking-[0.2em] mb-2">Smart Space Analytics</h4>
             <p className="text-xs leading-relaxed">AI analysis suggests your current layout is 88% efficient. Try removing the divider for a more open feel.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
