import React from 'react';
import { Menu, Sparkles, ArrowRight } from 'lucide-react';

interface HeaderBarProps {
  onCtaClick: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({ onCtaClick }) => {
  return (
    <header className="sticky top-0 z-50 bg-[#07050d]/90 backdrop-blur-md border-b border-purple-900/30 px-3 py-2.5">
      <div className="max-w-4xl mx-auto flex items-center justify-between bg-[#0e0a1a] border border-purple-800/40 rounded-full px-4 py-2 shadow-[0_0_20px_rgba(168,85,247,0.15)]">
        {/* Logo Badge */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-900 to-purple-600 border border-purple-400/40 flex items-center justify-center p-0.5 shadow-sm">
            <span className="font-display font-extrabold text-white text-xs tracking-tighter">
              CAI
            </span>
          </div>
          <div>
            <div className="text-xs font-extrabold font-display tracking-wider text-white flex items-center gap-1.5">
              <span>CURRÍCULO ALTO IMPACTO</span>
            </div>
          </div>
        </div>

        {/* CTA Button & Menu */}
        <div className="flex items-center gap-2">
          <button
            onClick={onCtaClick}
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-display font-bold text-xs uppercase tracking-wide hover:brightness-110 transition-all shadow-[0_0_15px_rgba(168,85,247,0.3)]"
          >
            <span>GARANTIR VAGA</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button 
            onClick={onCtaClick}
            className="w-8 h-8 rounded-full bg-purple-950/70 border border-purple-800/50 flex items-center justify-center text-purple-300 hover:text-white hover:border-purple-500 transition-colors"
            title="Menu"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};

