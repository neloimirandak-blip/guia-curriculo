import React, { useState } from 'react';
import { X, BookOpen, ChevronRight, Sparkles, Eye, CheckCircle2 } from 'lucide-react';
import { TABLE_OF_CONTENTS } from '../data/landingData';
import ebookCoverMain from '../assets/images/ebook_cover_main_1785760312352.jpg';

interface PreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCtaClick: () => void;
}

export const PreviewModal: React.FC<PreviewModalProps> = ({ isOpen, onClose, onCtaClick }) => {
  const [activeTab, setActiveTab] = useState<'indice' | 'amostra' | 'modelo'>('indice');

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-3xl bg-[#0d0a17] border border-purple-800/50 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden my-8 text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Purple Theme */}
        <div className="p-5 sm:p-6 bg-[#130d29] border-b border-purple-800/40 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img 
              src={ebookCoverMain} 
              alt="Capa do Ebook" 
              className="w-12 sm:w-16 h-auto rounded-lg shadow-md border border-purple-500/40 object-cover flex-shrink-0"
              referrerPolicy="no-referrer"
            />
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-950/80 border border-purple-800/60 text-purple-300 text-[10px] font-bold uppercase tracking-wider mb-1">
                <Sparkles className="w-3 h-3 text-purple-400" />
                <span>AMOSTRA EXCLUSIVA DO EBOOK</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold font-display uppercase text-white tracking-wide">
                Guia Completo para Criar um Currículo de Alto Impacto
              </h3>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-purple-950/80 transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-purple-900/30 bg-[#080512] px-6 pt-3 gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('indice')}
            className={`pb-3 px-4 text-xs font-bold font-sans uppercase tracking-wider border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'indice'
                ? 'border-purple-500 text-purple-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Índice Completo
          </button>
          <button
            onClick={() => setActiveTab('amostra')}
            className={`pb-3 px-4 text-xs font-bold font-sans uppercase tracking-wider border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'amostra'
                ? 'border-purple-500 text-purple-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Trecho do Capítulo 1
          </button>
          <button
            onClick={() => setActiveTab('modelo')}
            className={`pb-3 px-4 text-xs font-bold font-sans uppercase tracking-wider border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'modelo'
                ? 'border-purple-500 text-purple-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Exemplo Antes vs Depois
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-4 font-sans text-sm text-slate-300">
          {activeTab === 'indice' && (
            <div className="space-y-3">
              <p className="text-xs text-slate-400 italic">
                Abaixo está a estrutura exata das 30+ páginas do livro que irás receber:
              </p>
              <div className="grid gap-2.5">
                {TABLE_OF_CONTENTS.map((item, idx) => (
                  <div 
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#080512] border border-purple-900/30 flex items-start gap-3 hover:border-purple-600/40 transition-colors"
                  >
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-950 text-purple-300 text-xs font-bold flex items-center justify-center font-mono border border-purple-800/50">
                      {idx + 1}
                    </span>
                    <span className="text-slate-200 text-xs sm:text-sm font-medium leading-relaxed">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'amostra' && (
            <div className="space-y-4 bg-[#080512] p-5 rounded-2xl border border-purple-900/40">
              <div className="flex items-center justify-between border-b border-purple-900/30 pb-2">
                <span className="text-xs uppercase tracking-widest text-purple-400 font-mono font-bold">
                  Capítulo 1 • Trecho
                </span>
                <span className="text-[10px] text-slate-500">Página 4 de 34</span>
              </div>
              <h4 className="text-base font-bold text-white font-sans">
                Por que 92% dos Currículos em Angola São Eliminados em 6 Segundos?
              </h4>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                "No mercado angolano atual, o departamento de Recursos Humanos de uma empresa em Luanda recebe, em média, de 300 a 800 candidaturas para uma única vaga. O recrutador não lê o seu currículo do início ao fim; ele faz uma varredura visual de apenas 6 segundos.
              </p>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                Se os primeiros três centímetros da folha contiverem erros banais — como o uso do antigo número de BI, fotos em ambientes festivos, e-mails informais ou a ausência de um Resumo Profissional focado em conquistas —, a sua candidatura vai diretamente para a lixeira digital."
              </p>
              <div className="p-3.5 rounded-xl bg-purple-950/40 border-l-4 border-purple-500 text-xs text-purple-200">
                💡 <strong>Regra de Ouro do Miranda:</strong> O seu currículo não é a sua biografia inteira. É um folheto publicitário de alta precisão onde você é o produto e o recrutador é o comprador.
              </div>
            </div>
          )}

          {activeTab === 'modelo' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-400">
                Amostra do método "Antes vs Depois" ensinado no livro para transformar a descrição da tua experiência:
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-pink-950/20 border border-pink-800/40 space-y-2">
                  <div className="text-xs font-bold text-pink-400 uppercase tracking-wider">
                    ❌ Errado (O que 90% faz em Angola)
                  </div>
                  <p className="text-xs text-slate-300 italic bg-black/40 p-3 rounded-xl border border-pink-900/30">
                    "Trabalhei no atendimento ao cliente, atendia chamadas e fazia recepção de documentos na empresa X."
                  </p>
                  <p className="text-[11px] text-pink-300/80">
                    Vago, passivo e sem demonstração de impacto ou resultados reais.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-800/40 space-y-2">
                  <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                    ✓ Certo (Método de Alto Impacto)
                  </div>
                  <p className="text-xs text-slate-300 italic bg-black/40 p-3 rounded-xl border border-emerald-900/30">
                    "Geri o atendimento presencial de +50 clientes diários, reduzindo o tempo de espera em 30% e organizando o arquivo digital da empresa."
                  </p>
                  <p className="text-[11px] text-emerald-300/80">
                    Utiliza verbos de ação, métricas e transmite competência técnica imediata.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer with CTA */}
        <div className="p-6 bg-[#080512] border-t border-purple-900/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <div className="text-xs text-slate-400">Gostaste da prévia?</div>
            <div className="text-sm font-bold text-white">
              Garante todas as 30+ páginas + Bónus por apenas <span className="text-purple-300">5.000 Kz</span>
            </div>
          </div>
          <button
            onClick={() => {
              onClose();
              onCtaClick();
            }}
            className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-display font-bold text-xs uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2"
          >
            <span>QUERO O LIVRO COMPLETO (5.000 KZ)</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
