import React from 'react';
import { Star } from 'lucide-react';

export const SocialProofSection: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      initials: 'JK',
      name: 'João K.',
      location: 'Luanda • 22 anos',
      text: 'Tava há 2 anos a entregar currículo. Em 6 dias depois de entrar no Legacy e aplicar o método no meu currículo fiz a primeira candidatura — e fui chamado para 3 entrevistas. Hoje trabalho com salário fixo de 250 mil Kz!'
    },
    {
      id: 2,
      initials: 'EM',
      name: 'Edmilson M.',
      location: 'Benguela • 26 anos',
      text: 'Comecei só com o telemóvel. O módulo de formatação no Canva e e-mail mudou tudo — finalmente entendi onde estava a queimar oportunidades. Mês passado assinei contrato de trabalho de 340 mil Kz.'
    },
    {
      id: 3,
      initials: 'AP',
      name: 'Ana Paula D.',
      location: 'Huíla • 24 anos',
      text: 'O que me prendeu foi ver alguém angolano a ensinar pra realidade angolana. Em 3 semanas ajustei meu currículo e fui chamada no primeiro envio pelo WhatsApp — e finalmente saí de casa dos meus pais.'
    }
  ];

  return (
    <section className="py-8 sm:py-12 bg-[#07050d] text-slate-100 relative">
      <div className="max-w-3xl mx-auto px-4 space-y-6">
        
        {/* Tag Pill */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#130d29] border border-purple-800/50 text-purple-300 text-[11px] font-semibold tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-purple-500"></span>
            <span>QUEM JÁ É LEGACY</span>
          </div>
        </div>

        {/* Section Headline */}
        <div className="text-center space-y-3">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase text-white leading-tight">
            ANGOLANOS REAIS. <br />
            RESULTADOS <span className="text-purple-400 font-handwriting text-4xl sm:text-6xl lowercase">reais.</span>
          </h2>
        </div>

        {/* Testimonials List */}
        <div className="space-y-4 pt-2">
          {testimonials.map((t) => (
            <div 
              key={t.id}
              className="p-6 rounded-2xl bg-[#0d0a17] border border-purple-900/40 space-y-4 hover:border-purple-600/50 transition-colors shadow-lg relative"
            >
              {/* Stars */}
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>

              {/* Quote icon */}
              <div className="font-serif text-3xl text-purple-500 font-bold leading-none">
                ”
              </div>

              {/* Comment */}
              <p className="text-sm text-slate-200 font-sans leading-relaxed">
                {t.text}
              </p>

              {/* Author Footer */}
              <div className="flex items-center gap-3 pt-3 border-t border-purple-900/30">
                <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center font-bold text-white text-sm">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-bold text-white font-sans">
                    {t.name}
                  </div>
                  <div className="text-xs text-slate-400 font-sans">
                    {t.location}
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

