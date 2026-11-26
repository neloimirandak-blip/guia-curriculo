import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Como vou receber o livro após fazer o pagamento de 5.000 Kz?',
      a: 'A entrega é imediata. Assim que confirmar o pagamento via Multicaixa Express ou IBAN, o nosso sistema envia o ficheiro PDF diretamente para o teu WhatsApp ou e-mail com os modelos editáveis no Canva.'
    },
    {
      q: 'Não tenho computador, consigo ler e editar tudo no telemóvel?',
      a: 'Sim! 100% do conteúdo, modelos no Canva e scripts foram formatados a pensar em quem usa o telemóvel no dia a dia em Angola.'
    },
    {
      q: 'Sou recém-formado e não tenho nenhuma experiência de trabalho. Serve para mim?',
      a: 'Com certeza! Temos uma secção inteira dedicada a transformar projetos acadêmicos, trabalhos voluntários, cursos rápidos e habilidades pessoais no destaque do teu currículo.'
    },
    {
      q: 'E se eu tiver dúvidas ao preencher o modelo de currículo?',
      a: 'O livro inclui um guia passo a passo ilustrado com exemplos práticos ("certo" vs "errado") para preencheres o teu modelo em minutos sem complicações.'
    },
    {
      q: 'Como funciona a garantia de 7 dias?',
      a: 'Se dentro de 7 dias leres o livro e achares que não valeu os 5.000 Kz, basta solicitar a devolução e devolvemos 100% do teu dinheiro sem rodeios.'
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-8 sm:py-12 bg-[#07050d] text-slate-100 relative">
      <div className="max-w-3xl mx-auto px-4 space-y-6">
        
        {/* Tag Pill */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#130d29] border border-purple-800/50 text-purple-300 text-[11px] font-semibold tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-purple-500"></span>
            <span>PERGUNTAS FREQUENTES</span>
          </div>
        </div>

        {/* Section Headline */}
        <div className="text-center space-y-3">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase text-white leading-tight">
            AINDA TENS <span className="text-purple-400">DÚVIDAS?</span>
          </h2>
        </div>

        {/* Accordion List */}
        <div className="space-y-3 pt-2">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                className="rounded-2xl bg-[#0d0a17] border border-purple-900/40 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-sans text-sm sm:text-base font-bold text-white hover:text-purple-300 transition-colors"
                >
                  <span>{faq.q}</span>
                  <div className={`p-1.5 rounded-full bg-purple-950/80 border border-purple-800/50 text-purple-300 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 bg-purple-800/40' : ''
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-300 font-sans leading-relaxed border-t border-purple-900/30 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
