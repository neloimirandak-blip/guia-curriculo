import React from 'react';
import { ArrowRight, ShieldCheck, Zap } from 'lucide-react';

interface FinalCtaSectionProps {
  onCtaClick: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onCtaClick }) => {
  return (
    <section className="py-10 sm:py-14 bg-[#07050d] text-slate-100 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-900/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-3xl mx-auto px-4 relative z-10 text-center space-y-6">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#130d29] border border-purple-800/50 text-purple-300 text-[11px] font-semibold tracking-wider uppercase">
          <Zap className="w-3.5 h-3.5 text-purple-400" />
          <span>A TUA DECISÃO HOJE</span>
        </div>

        <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase text-white leading-tight">
          VAI CONTINUAR A ESPERAR OU VAI <br />
          <span className="text-purple-400 font-handwriting text-4xl sm:text-6xl lowercase">
            mudar o teu futuro?
          </span>
        </h2>

        <p className="text-sm sm:text-base text-slate-300 font-sans max-w-xl mx-auto leading-relaxed">
          O mercado de trabalho em Angola não perdoa a hesitação. Cada dia que passa a enviar currículos antigos é uma oportunidade a menos. Investe 5.000 Kz no teu futuro hoje.
        </p>

        {/* Pricing Anchor Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0d0a17] border border-purple-800/50 space-y-6 max-w-lg mx-auto shadow-2xl">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 uppercase font-sans tracking-widest">Investimento Único</span>
            <div className="font-display text-5xl sm:text-6xl font-black text-purple-300">
              5.000 KZ
            </div>
            <span className="text-xs text-slate-500 line-through">Valor Normal: 15.000 KZ</span>
          </div>

          <button
            onClick={onCtaClick}
            className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-500 hover:to-indigo-500 text-white font-display font-bold text-xl uppercase tracking-wider transition-all shadow-[0_0_30px_rgba(168,85,247,0.5)] flex items-center justify-center gap-2 group"
          >
            <span>QUERO APROVEITAR AGORA</span>
            <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
          </button>

          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 font-sans pt-2 border-t border-purple-900/30">
            <ShieldCheck className="w-4 h-4 text-purple-400" />
            <span>Garantia incondicional de 7 dias • Entrega imediata em PDF</span>
          </div>
        </div>

      </div>
    </section>
  );
};
