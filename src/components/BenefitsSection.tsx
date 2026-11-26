import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Sparkles } from 'lucide-react';
import { EBOOK_LEARNING_SECTIONS, BOOK_DETAILS } from '../data/landingData';
import ebook3dSpread from '../assets/images/ebook_3d_spread_1785760378058.jpg';

interface BenefitsSectionProps {
  onCtaClick: () => void;
}

export const BenefitsSection: React.FC<BenefitsSectionProps> = ({ onCtaClick }) => {
  return (
    <section className="py-8 sm:py-12 bg-[#07050d] text-slate-100 relative">
      <div className="max-w-3xl mx-auto px-4 space-y-6">
        
        {/* Tag Pill */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#130d29] border border-purple-800/50 text-purple-300 text-[11px] font-semibold tracking-wider uppercase">
            <BookOpen className="w-3.5 h-3.5 text-purple-400" />
            <span>CONTEÚDO COMPLETO DO EBOOK</span>
          </div>
        </div>

        {/* Section Headline */}
        <div className="text-center space-y-3">
          <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-extrabold uppercase text-white leading-tight">
            NO <span className="text-purple-400 font-handwriting text-3xl sm:text-5xl md:text-6xl lowercase">"{BOOK_DETAILS.title}"</span>, VOCÊ APRENDE:
          </h2>

          <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-2xl mx-auto pt-1">
            É um guia do início ao fim: desde montar o currículo até ser efetivamente contratado e se destacar no primeiro emprego — tudo adaptado à realidade do mercado angolano.
          </p>
        </div>

        {/* Strategic 3D Book Showcase Banner */}
        <div className="rounded-2xl overflow-hidden border border-purple-800/40 bg-[#0d091a] shadow-xl max-w-2xl mx-auto my-4 group">
          <img 
            src={ebook3dSpread} 
            alt="Visão 3D da capa e contracapa do Guia Completo" 
            className="w-full h-auto object-cover max-h-80 sm:max-h-96 group-hover:scale-102 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="p-4 bg-[#0a0715] border-t border-purple-900/40 text-center">
            <p className="text-xs text-purple-300 font-medium">
              Conteúdo prático • Formato Digital PDF em Alta Definição
            </p>
          </div>
        </div>

        {/* Ebook Learning Cards Grid */}
        <div className="space-y-4 pt-2">
          {EBOOK_LEARNING_SECTIONS.map((section, idx) => (
            <div 
              key={idx} 
              className="p-6 rounded-2xl bg-[#0d0a17] border border-purple-900/40 space-y-4 hover:border-purple-600/50 transition-colors shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl sm:text-3xl font-extrabold text-purple-400/90">
                  {section.num}
                </span>
                <span className="text-[10px] font-bold text-purple-300 bg-purple-950/80 border border-purple-800/60 px-3 py-1 rounded-full uppercase tracking-wider">
                  {section.category}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-white font-sans border-b border-purple-900/30 pb-2">
                {section.title}
              </h3>

              <ul className="space-y-2.5 font-sans text-xs sm:text-sm text-slate-300">
                {section.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <div className="pt-4 text-center">
          <button
            onClick={onCtaClick}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-500 hover:to-indigo-500 text-white font-display font-bold text-xl uppercase tracking-wider transition-all shadow-[0_0_25px_rgba(168,85,247,0.4)] inline-flex items-center justify-center gap-2"
          >
            <span>QUERO O MEU EBOOK AGORA (5.000 KZ)</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          <p className="text-xs text-slate-400 font-sans mt-2">
            Entrega imediata em ficheiro PDF no teu WhatsApp e E-mail
          </p>
        </div>

      </div>
    </section>
  );
};
