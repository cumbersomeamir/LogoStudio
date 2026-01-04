
import React from 'react';
import { GeneratedMedia } from '../types';

interface MediaGalleryProps {
  items: GeneratedMedia[];
  onPreview: (item: GeneratedMedia) => void;
}

const MediaGallery: React.FC<MediaGalleryProps> = ({ items, onPreview }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {items.map((item) => (
        <div key={item.id} className="group relative glass rounded-[2rem] overflow-hidden border border-white/5 bg-white/[0.02] transition-all hover:border-white/20 hover:bg-white/[0.04]">
          <div className="aspect-square relative p-6 cursor-pointer" onClick={() => onPreview(item)}>
            <img 
              src={item.url} 
              alt={item.prompt} 
              className="w-full h-full object-contain rounded-2xl shadow-2xl transition-transform duration-700 group-hover:scale-[1.05]"
            />
            
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-2xl">
                <i className="fas fa-expand text-sm"></i>
              </div>
            </div>
          </div>
          
          <div className="p-8 border-t border-white/5">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-indigo-400">Concept No. {item.id.slice(-4)}</span>
            </div>
            <p className="text-[11px] text-gray-400 line-clamp-2 leading-relaxed italic mb-6">"{item.prompt}"</p>
            <div className="flex justify-between items-center pt-4 border-t border-white/5">
              <span className="text-[9px] text-gray-600 font-bold uppercase tracking-widest">
                {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  navigator.clipboard.writeText(item.prompt);
                }}
                className="text-[8px] text-gray-500 hover:text-white uppercase font-black tracking-widest transition-colors"
                title="Copy Prompt"
              >
                Copy Prompt
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MediaGallery;
