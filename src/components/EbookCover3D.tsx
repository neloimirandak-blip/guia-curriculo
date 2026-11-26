import React from 'react';
import { BookOpen, Sparkles, Award, ShieldCheck } from 'lucide-react';

interface EbookCover3DProps {
  onOpenPreview?: () => void;
  className?: string;
}

export const EbookCover3D: React.FC<EbookCover3DProps> = ({ onOpenPreview, className = '' }) => {
  return (
    <div className={`relative group perspective-1000 ${className}`}>
      {/* Background Ambient Gold Glow */}
      <div className="absolute -inset-4 bg-gradient-to-r from-[#D4AF37]/30 via-[#F3E5AB]/20 to-[#B8860B]/30 rounded-3xl blur-2xl opacity-60 group-hover:opacity-90 transition-all duration-700"></div>

      {/* Main 3D Book Container */}
      <div className="relative w-full max-w-[340px] sm:max-w-[380px] mx-auto aspect-[1/1.42] rounded-r-2xl rounded-l-sm bg-[#0A0E17] border border-[#D4AF37]/40 shadow-[0_20px_50px_rgba(0,0,0,0.8)] transition-all duration-500 transform group-hover:rotate-y-[-6deg] group-hover:scale-[1.02] overflow-hidden flex flex-col justify-between p-6 sm:p-8">
        
        {/* Leather Grain Texture Effect overlay */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay"
          style={{
            backgroundImage: `radial-gradient(#D4AF37 0.75px, transparent 0.75px), radial-gradient(#000000 0.75px, #080C14 0.75px)`,
            backgroundSize: '12px 12px',
            backgroundPosition: '0 0, 6px 6px'
          }}
        ></div>

        {/* Book Spine Simulation (Left Side Effect) */}
        <div className="absolute left-0 top-0 bottom-0 w-5 sm:w-6 bg-gradient-to-r from-[#030509] via-[#1E293B] to-[#0A0E17] border-r border-[#D4AF37]/30 flex flex-col items-center justify-between py-6">
          <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></div>
          <span className="text-[9px] tracking-[0.3em] uppercase text-[#D4AF37]/80 font-cinzel rotate-90 whitespace-nowrap origin-center my-auto">
            MIRANDA • EDIÇÃO ANGOLA
          </span>
          <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></div>
        </div>

        {/* Metallic Gold Double Frame */}
        <div className="absolute inset-3 sm:inset-4 border border-[#D4AF37]/40 rounded-r-lg pointer-events-none"></div>
        <div className="absolute inset-4 sm:inset-5 border border-[#D4AF37]/20 rounded-r-lg pointer-events-none"></div>

        {/* Top Header Badge */}
        <div className="relative z-10 pl-4 sm:pl-5 flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/40 text-[#F3E5AB] text-[10px] sm:text-xs font-semibold tracking-wider uppercase font-cinzel">
            <Award className="w-3.5 h-3.5 text-[#D4AF37]" />
            Edição Angola 2026
          </div>
          <div className="flex items-center gap-1 text-[#D4AF37] text-xs font-serif italic">
            <Sparkles className="w-3 h-3 animate-pulse" />
            Elegância & Prática
          </div>
        </div>

        {/* Center Book Title & Subtitle */}
        <div className="relative z-10 pl-4 sm:pl-5 my-auto text-left space-y-3">
          <div className="inline-block text-[#D4AF37] text-xs uppercase tracking-[0.2em] font-semibold font-cinzel border-b border-[#D4AF37]/40 pb-1">
            Manual Definitivo de Carreira
          </div>
          
          <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold font-cinzel text-gold-gradient leading-tight tracking-tight drop-shadow-md">
            O GUIA COMPLETO
          </h1>

          <div className="text-xs sm:text-sm font-serif italic text-slate-200 border-l-2 border-[#D4AF37] pl-3 py-1">
            para Criar um Currículo de Alto Impacto e Ser Contratado em Angola
          </div>

          <div className="pt-2 flex items-center gap-2">
            <span className="inline-block w-8 h-[1px] bg-[#D4AF37]"></span>
            <span className="text-[10px] uppercase tracking-widest text-[#F3E5AB]/80 font-sans">
              30+ Páginas • Formato PDF Digital
            </span>
          </div>
        </div>

        {/* Bottom Author Section */}
        <div className="relative z-10 pl-4 sm:pl-5 pt-4 border-t border-[#D4AF37]/30 flex items-center justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-slate-400 font-sans">
              Autor
            </div>
            <div className="text-base sm:text-lg font-bold font-cinzel text-gold-gradient tracking-wide">
              MIRANDA
            </div>
          </div>

          {/* Seal / Badge */}
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4AF37] via-[#B8860B] to-[#594000] p-[1px] shadow-lg flex items-center justify-center">
            <div className="w-full h-full rounded-full bg-[#0A0E17] flex flex-col items-center justify-center text-center p-1">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-[7px] font-bold text-[#F3E5AB] leading-none uppercase tracking-tighter mt-0.5">
                100% Angola
              </span>
            </div>
          </div>
        </div>

        {/* Shiny Hover Reflection */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
      </div>

      {/* Quick Action Button below cover */}
      {onOpenPreview && (
        <div className="mt-4 text-center">
          <button
            onClick={onOpenPreview}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111827] border border-[#D4AF37]/50 text-[#F3E5AB] text-xs font-semibold hover:bg-[#D4AF37] hover:text-[#080C14] transition-all duration-300 shadow-md group/btn"
          >
            <BookOpen className="w-4 h-4 text-[#D4AF37] group-hover/btn:text-[#080C14]" />
            <span>Espreitar o Livro por Dentro (Amostra Grátis)</span>
          </button>
        </div>
      )}
    </div>
  );
};
