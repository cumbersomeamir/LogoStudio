
import React from 'react';

interface GenerationLoaderProps {
  status: string;
}

const GenerationLoader: React.FC<GenerationLoaderProps> = ({ status }) => {
  return (
    <div className="glass p-10 rounded-3xl flex flex-col items-center justify-center text-center space-y-6 animate-pulse border-indigo-500/20 bg-indigo-500/5">
      <div className="relative">
        <div className="w-16 h-16 border-2 border-indigo-500/10 border-t-indigo-500 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <i className="fas fa-sparkles text-indigo-400 text-xs"></i>
        </div>
      </div>
      <div>
        <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-white mb-2">Designing Concept</h3>
        <p className="text-indigo-300 text-xs font-medium italic opacity-70">"{status}"</p>
      </div>
    </div>
  );
};

export default GenerationLoader;
