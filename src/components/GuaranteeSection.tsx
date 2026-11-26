import React from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

export const GuaranteeSection: React.FC = () => {
  return (
    <section className="py-6 sm:py-8 bg-[#07050d] text-slate-100 relative">
      <div className="max-w-3xl mx-auto px-4">
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0d0a17] border border-amber-500/40 space-y-4 text-center sm:text-left flex flex-col sm:flex-row items-center gap-6 shadow-xl">
          <div className="w-20 h-20 rounded-2xl bg-amber-500/10 border border-amber-500/40 text-amber-400 font-display font-extrabold text-2xl flex flex-col items-center justify-center flex-shrink-0">
            <span>7</span>
            <span className="text-[10px] font-sans font-bold uppercase tracking-wider">DIAS</span>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold font-sans text-white">
              Garantia Incondicional de 7 Dias
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
              Adquire o livro hoje, lê todo o conteúdo e aplica o método. Se dentro de 7 dias achares que o conteúdo não valeu cada Kwanza investido, basta solicitar a devolução e devolvemos 100% do teu dinheiro sem rodeios.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
