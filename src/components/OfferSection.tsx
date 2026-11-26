import React from 'react';
import { Gift, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { BONUSES_LIST } from '../data/landingData';

interface OfferSectionProps {
  onCtaClick: () => void;
}

export const OfferSection: React.FC<OfferSectionProps> = ({ onCtaClick }) => {
  return (
    <section className="py-14 sm:py-20 bg-[#07050d] text-slate-100 relative">
      <div className="max-w-3xl mx-auto px-4 space-y-8">
        
        {/* Tag Pill */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#130d29] border border-purple-800/50 text-purple-300 text-[11px] font-semibold tracking-wider uppercase">
            <Gift className="w-3.5 h-3.5 text-purple-400" />
            <span>PACOTE COMPLETO DE BÓNUS</span>
          </div>
        </div>

        {/* Section Headline */}
        <div className="text-center space-y-3">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase text-white leading-tight">
            LEVAS AINDA <br />
            <span className="text-purple-400 font-handwriting text-4xl sm:text-6xl lowercase">
              3 bónus exclusivos grátis.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-sans max-w-xl mx-auto">
            Estes recursos complementares valem mais de 30.000 Kz individualmente, mas são 100% gratuitos para quem garantir o livro hoje.
          </p>
        </div>

        {/* Bonus Cards Grid */}
        <div className="space-y-4 pt-2">
          {BONUSES_LIST.map((bonus, idx) => (
            <div 
              key={idx} 
              className="p-6 rounded-2xl bg-[#0d0a17] border border-purple-900/40 space-y-3 hover:border-purple-600/50 transition-colors shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-purple-300 bg-purple-950/80 border border-purple-800/60 px-3 py-1 rounded-full uppercase tracking-wider">
                  Bónus 0{idx + 1}
                </span>
                <span className="text-xs font-bold text-slate-500 line-through">
                  Valor: {bonus.value}
                </span>
              </div>

              <h3 className="text-lg font-bold font-sans text-white">
                {bonus.title}
              </h3>

              <p className="text-sm text-slate-300 font-sans leading-relaxed">
                {bonus.description}
              </p>

              <div className="pt-2 flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                <span>Incluído Gratuitamente no Pacote de 5.000 KZ</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
