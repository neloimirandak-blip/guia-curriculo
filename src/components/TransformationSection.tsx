import React from 'react';
import { ArrowRight, XCircle, CheckCircle2, TrendingUp } from 'lucide-react';

interface TransformationSectionProps {
  onCtaClick: () => void;
}

export const TransformationSection: React.FC<TransformationSectionProps> = ({ onCtaClick }) => {
  return (
    <section className="py-8 sm:py-12 bg-[#07050d] text-slate-100 relative">
      <div className="max-w-3xl mx-auto px-4 space-y-6">
        


        {/* Comparison Cards */}
        <div className="space-y-4 pt-2">
          
          {/* Card BEFORE */}
          <div className="p-6 rounded-2xl bg-[#0d0a17] border border-pink-900/40 space-y-4 relative overflow-hidden shadow-lg">
            <div className="inline-block px-3 py-1 rounded-full bg-pink-950/80 border border-pink-800/40 text-pink-300 text-xs font-semibold tracking-wider uppercase">
              SITUAÇÃO ATUAL (O QUE TE TRAVA)
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-pink-950/80 border border-pink-500/30 flex items-center justify-center text-pink-400 flex-shrink-0">
                <XCircle className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white font-sans">
                O Candidato Invisível
              </h3>
            </div>

            <ul className="space-y-3 text-xs sm:text-sm text-slate-300 font-sans">
              <li className="flex items-start gap-2.5">
                <span className="text-pink-400 font-bold">✕</span>
                <span><strong>Formatação genérica em Word</strong> sem hierarquia visual e difícil de ler no telemóvel dos RHs.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-pink-400 font-bold">✕</span>
                <span><strong>E-mails enviados a frio sem assunto ou mensagem</strong> — descartados antes de o anexo ser aberto.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-pink-400 font-bold">✕</span>
                <span><strong>Apenas lista de tarefas genéricas</strong> sem destacar resultados, números ou competências reais.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-pink-400 font-bold">✕</span>
                <span><strong>Bloqueio de nervosismo nas entrevistas</strong> por não saber responder a perguntas sobre pontos fracos e pretensão salarial em Angola.</span>
              </li>
            </ul>

            <div className="p-3 rounded-xl bg-pink-950/30 border border-pink-900/40 text-xs text-pink-300 font-medium text-center">
              Resultado: Semanas de silêncio, frustração e dependência financeira.
            </div>
          </div>

          {/* Card AFTER */}
          <div className="p-6 rounded-2xl bg-[#0d0a17] border border-purple-800/50 space-y-4 relative overflow-hidden shadow-xl">
            <div className="inline-block px-3 py-1 rounded-full bg-purple-950/80 border border-purple-700/50 text-purple-200 text-xs font-semibold tracking-wider uppercase">
              Com o método secreto.
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-950/80 border border-purple-500/30 flex items-center justify-center text-purple-300 flex-shrink-0">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white font-sans">
                O Candidato de Alto Impacto
              </h3>
            </div>

            <ul className="space-y-3 text-xs sm:text-sm text-slate-200 font-sans">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                <span><strong>Currículo moderno criado no Canva</strong> com padrão de designer profissional e legibilidade impecável no telemóvel.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                <span><strong>Modelos de e-mail e WhatsApp irresistíveis</strong> que fazem os recrutadores responderem com agendamento.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                <span><strong>Uso de verbos de ação poderosos</strong> e separação clara entre Hard Skills e Soft Skills certas.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                <span><strong>Domínio total das 30 perguntas da entrevista</strong> com respostas modelo testadas para o mercado angolano.</span>
              </li>
            </ul>

            <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-800/50 text-xs text-purple-200 font-semibold text-center">
              Resultado: Convites para entrevistas com confiança e contratação acelerada!
            </div>
          </div>

        </div>

        {/* CTA */}
        <div className="pt-2 text-center">
          <button
            onClick={onCtaClick}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-500 hover:to-indigo-500 text-white font-display font-bold text-xl uppercase tracking-wider transition-all shadow-[0_0_25px_rgba(168,85,247,0.4)] inline-flex items-center justify-center gap-2"
          >
            <span>QUERO APLICAR O MÉTODO HOJE (5.000 KZ)</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
};
