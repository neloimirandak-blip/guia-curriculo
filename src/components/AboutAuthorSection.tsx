import React from 'react';

export const AboutAuthorSection: React.FC = () => {
  return (
    <section className="py-8 sm:py-12 bg-[#07050d] text-slate-100 relative">
      <div className="max-w-3xl mx-auto px-4 space-y-6">
        
        {/* Tag Pill */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#130d29] border border-purple-800/50 text-purple-300 text-[11px] font-semibold tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-purple-500"></span>
            <span>QUEM É MIRANDA?</span>
          </div>
        </div>

        {/* Section Headline */}
        <div className="text-center space-y-3">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase text-white leading-tight">
            QUEM ESTÁ A ENSINAR-TE <br className="hidden sm:block" />
            <span className="text-purple-400 font-handwriting text-4xl sm:text-6xl lowercase">
              a fazer história?
            </span>
          </h2>
        </div>

        {/* Content Box */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0d0a17] border border-purple-900/40 space-y-5 text-slate-300 font-sans text-sm sm:text-base leading-relaxed shadow-xl">
          <p>
            Eu não sou nenhum "guru de palco" a dar conselhos teóricos trazidos do estrangeiro. Sou angolano, vivo aqui em Angola e sei exactamente como funciona a correria no mercado de trabalho de Luanda e das províncias.
          </p>
          
          <p>
            Depois de ver centenas de jovens formados e dedicados a passar anos desempregados sem resposta dos recrutadores, percebi o problema: <strong className="text-white">o mercado de trabalho mudou, mas as pessoas continuam a entregar currículos do século passado.</strong>
          </p>

          <p>
            Criei o método do <strong>Guia Completo para Criar um Currículo de Alto Impacto</strong> para resolver isto na prática. Sem rodeios, sem teorias compridas. Apenas o passo a passo exato que precisas para ser chamado e contratado.
          </p>

          {/* Quote */}
          <div className="p-4 rounded-2xl bg-[#080512] border-l-4 border-purple-500 text-purple-200 italic font-sans text-xs sm:text-sm">
            "O meu compromisso não é vender-te mais um PDF pra ficar guardado no telemóvel. É ver-te com trabalho, salário digno e independência financeira em Angola."
          </div>
        </div>

      </div>
    </section>
  );
};

