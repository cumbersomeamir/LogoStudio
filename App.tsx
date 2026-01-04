
import React, { useState } from 'react';
import { 
  generateLogo
} from './services/geminiService';
import { AppState, GeneratedMedia, AspectRatio } from './types';
import MediaGallery from './components/MediaGallery';
import GenerationLoader from './components/GenerationLoader';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    isGenerating: false,
    statusMessage: '',
    mediaHistory: [],
    selectedAspectRatio: '1:1',
  });

  const [prompt, setPrompt] = useState('');
  const [previewImage, setPreviewImage] = useState<GeneratedMedia | null>(null);

  const handleGenerateLogo = async () => {
    if (!prompt.trim()) return;
    
    setState(prev => ({ ...prev, isGenerating: true, statusMessage: 'Refining brand aesthetics...' }));
    try {
      const imageUrl = await generateLogo(prompt, state.selectedAspectRatio);
      const newMedia: GeneratedMedia = {
        id: Date.now().toString(),
        type: 'image',
        url: imageUrl,
        prompt: prompt,
        timestamp: Date.now(),
      };
      
      setState(prev => ({
        ...prev,
        isGenerating: false,
        mediaHistory: [newMedia, ...prev.mediaHistory],
      }));
    } catch (error: any) {
      console.error(error);
      alert("Design generation encountered an issue. Please refine your prompt and try again.");
      setState(prev => ({ ...prev, isGenerating: false }));
    }
  };

  return (
    <div className="min-h-screen pb-20 bg-[#050505]">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 glass px-8 py-5 flex justify-between items-center mb-10 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <i className="fas fa-shapes text-white text-lg"></i>
          </div>
          <span className="text-xl font-black tracking-tighter uppercase">Logo<span className="gradient-text">Studio</span></span>
        </div>
        <div className="hidden md:flex items-center gap-2">
          <div className="px-3 py-1 bg-white/5 rounded-full border border-white/10">
            <span className="text-[9px] text-gray-400 uppercase tracking-widest font-bold">Identity Engine v2.5</span>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Control Panel */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass p-8 rounded-[2.5rem] shadow-2xl border-white/5 bg-white/[0.02] backdrop-blur-3xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 rounded-full bg-indigo-500/10 flex items-center justify-center">
                <i className="fas fa-sliders text-indigo-400 text-xs"></i>
              </div>
              <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-200">Creative Brief</h2>
            </div>

            <div className="space-y-8">
              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4">Brand Vision</label>
                <textarea 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe your brand essence, preferred shapes, and aesthetic mood..."
                  className="w-full bg-black/40 border border-white/5 rounded-2xl p-6 focus:ring-1 focus:ring-indigo-500/50 focus:outline-none min-h-[180px] text-sm leading-relaxed placeholder:text-gray-700 transition-all focus:bg-black/60 scrollbar-hide"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4">Format</label>
                <div className="grid grid-cols-3 gap-3">
                  {(['1:1', '16:9', '9:16'] as AspectRatio[]).map((ratio) => (
                    <button
                      key={ratio}
                      onClick={() => setState(prev => ({ ...prev, selectedAspectRatio: ratio }))}
                      className={`py-4 rounded-2xl text-[10px] font-black transition-all border uppercase tracking-widest ${
                        state.selectedAspectRatio === ratio 
                        ? 'bg-indigo-600 border-indigo-400 text-white shadow-xl shadow-indigo-500/10' 
                        : 'bg-white/5 border-white/5 text-gray-500 hover:border-white/20 hover:text-gray-300'
                      }`}
                    >
                      {ratio === '1:1' ? 'Square' : ratio === '16:9' ? 'Landscape' : 'Portrait'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6">
                <button 
                  disabled={state.isGenerating || !prompt.trim()}
                  onClick={handleGenerateLogo}
                  className="w-full py-5 bg-white text-black hover:bg-gray-200 disabled:opacity-20 disabled:cursor-not-allowed rounded-2xl font-black text-xs uppercase tracking-[0.25em] transition-all active:scale-[0.98] shadow-2xl"
                >
                  {state.isGenerating ? 'Synthesizing...' : 'Generate Identity'}
                </button>
              </div>
            </div>
          </div>
          
          <div className="glass p-6 rounded-[2rem] border-white/5 bg-white/[0.01] text-center">
            <p className="text-[9px] text-gray-600 font-bold uppercase tracking-widest leading-loose">
              High-Fidelity Vector Concepts Generated via Neural Processing
            </p>
          </div>
        </div>

        {/* Display Area */}
        <div className="lg:col-span-8 space-y-8">
          {state.isGenerating && (
            <GenerationLoader status={state.statusMessage} />
          )}

          <div className="glass p-10 rounded-[3rem] min-h-[700px] border-white/5 bg-white/[0.01]">
            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center">
                  <i className="fas fa-lightbulb text-purple-400 text-sm"></i>
                </div>
                <div>
                  <h2 className="text-lg font-black uppercase tracking-widest">Gallery</h2>
                  <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mt-1">Design Output Archive</p>
                </div>
              </div>
              <div className="text-[10px] font-black text-gray-700 bg-white/5 px-4 py-2 rounded-full border border-white/5 uppercase tracking-[0.2em]">
                {state.mediaHistory.length} Variations
              </div>
            </div>

            {state.mediaHistory.length === 0 && !state.isGenerating ? (
              <div className="flex flex-col items-center justify-center h-[500px] text-gray-700">
                <div className="w-32 h-32 rounded-full border border-dashed border-white/10 flex items-center justify-center mb-10 bg-white/[0.02]">
                   <i className="fas fa-plus text-3xl text-gray-800"></i>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-600">Awaiting Specifications</p>
                <p className="text-[11px] mt-4 text-gray-700 max-w-[280px] text-center leading-loose font-medium">
                  Your generated brand concepts will appear here in high fidelity.
                </p>
              </div>
            ) : (
              <MediaGallery items={state.mediaHistory} onPreview={setPreviewImage} />
            )}
          </div>
        </div>
      </main>

      {/* Fullscreen Preview Lightbox */}
      {previewImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/95 backdrop-blur-sm animate-in fade-in duration-300"
          onClick={() => setPreviewImage(null)}
        >
          <div 
            className="relative max-w-5xl w-full max-h-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setPreviewImage(null)}
              className="absolute -top-12 right-0 text-white/50 hover:text-white transition-colors"
            >
              <i className="fas fa-times text-2xl"></i>
            </button>
            <img 
              src={previewImage.url} 
              alt="Fullscreen Preview" 
              className="w-full h-auto max-h-[80vh] object-contain rounded-3xl shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/10"
            />
            <div className="mt-8 text-center glass p-6 rounded-2xl border-white/10 max-w-2xl">
              <p className="text-xs text-gray-400 italic mb-4">"{previewImage.prompt}"</p>
              <a 
                href={previewImage.url} 
                download={`logo-premium-${previewImage.id}.png`}
                className="inline-flex items-center gap-2 px-8 py-3 bg-white text-black rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-gray-200 transition-all"
              >
                <i className="fas fa-download"></i>
                Export Concept
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
