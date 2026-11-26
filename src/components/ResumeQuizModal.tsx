import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, AlertCircle, ArrowRight, RotateCcw } from 'lucide-react';

interface ResumeQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCtaClick: () => void;
}

export const ResumeQuizModal: React.FC<ResumeQuizModalProps> = ({ isOpen, onClose, onCtaClick }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const questions = [
    {
      title: "Quando envia o seu currículo por e-mail ou WhatsApp, que formato utiliza?",
      options: [
        { text: "Word (.docx) ou Imagem de telemóvel", points: 0 },
        { text: "PDF limpo com nome profissional do ficheiro", points: 25 },
        { text: "Nem sei ao certo, mando o que tiver", points: 0 }
      ]
    },
    {
      title: "O seu currículo possui um 'Resumo Profissional' focado em conquistas no início da página?",
      options: [
        { text: "Não, começo direto com dados pessoais ou escola", points: 0 },
        { text: "Sim, com verbos de ação e objetivos claros", points: 25 },
        { text: "Tenho apenas um parágrafo genérico copiado da internet", points: 10 }
      ]
    },
    {
      title: "Como descreve as suas experiências profissionais anteriores?",
      options: [
        { text: "Coloco apenas o cargo e o nome da empresa", points: 0 },
        { text: "Descrevo tarefas com números, resultados e habilidades", points: 25 },
        { text: "Ainda não tenho experiência formal e não sei o que meter", points: 5 }
      ]
    },
    {
      title: "Sabe exatamente como se comportar e responder às 30 perguntas mais difíceis das entrevistas em Angola?",
      options: [
        { text: "Não, fico muito nervoso(a) e improviso na hora", points: 0 },
        { text: "Tenho uma preparação média", points: 10 },
        { text: "Sim, domino as técnicas e respostas modelo", points: 25 }
      ]
    }
  ];

  const handleSelectOption = (points: number) => {
    const nextScore = score + points;
    setScore(nextScore);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setScore(0);
    setIsCompleted(false);
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-xl bg-[#0d0a17] border border-purple-800/50 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] p-6 sm:p-8 my-8 text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white hover:bg-purple-950/80 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!isCompleted ? (
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-purple-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>Diagnóstico de Impacto do Currículo (30s)</span>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Pergunta {currentQuestion + 1} de {questions.length}</span>
                <span>{Math.round(((currentQuestion + 1) / questions.length) * 100)}% concluído</span>
              </div>
              <div className="w-full h-2 bg-[#080512] rounded-full overflow-hidden border border-purple-900/30">
                <div 
                  className="h-full bg-gradient-to-r from-purple-600 to-indigo-500 transition-all duration-300"
                  style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                ></div>
              </div>
            </div>

            <h3 className="text-base sm:text-lg font-bold font-sans text-white leading-snug">
              {questions[currentQuestion].title}
            </h3>

            <div className="space-y-3 pt-2">
              {questions[currentQuestion].options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(opt.points)}
                  className="w-full text-left p-4 rounded-2xl bg-[#080512] border border-purple-900/40 hover:border-purple-500 hover:bg-purple-950/40 transition-all flex items-center justify-between group"
                >
                  <span className="text-xs sm:text-sm text-slate-200 group-hover:text-purple-200 font-sans">
                    {opt.text}
                  </span>
                  <ArrowRight className="w-4 h-4 text-purple-400 group-hover:text-purple-200 transform group-hover:translate-x-1 transition-transform" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6 text-center py-2 font-sans">
            <div className="inline-flex p-4 rounded-full bg-purple-950/80 border border-purple-700/50 text-purple-300">
              {score >= 75 ? (
                <CheckCircle2 className="w-10 h-10 text-emerald-400" />
              ) : (
                <AlertCircle className="w-10 h-10 text-purple-400" />
              )}
            </div>

            <div>
              <div className="text-xs uppercase tracking-widest text-slate-400 font-sans">
                A tua Pontuação Estimada de Mercado:
              </div>
              <div className="text-4xl sm:text-5xl font-black font-display text-purple-300 my-2">
                {score} / 100
              </div>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                {score < 50 ? (
                  <span className="text-pink-300">
                    <strong>Atenção:</strong> O teu currículo atual tem falhas graves que fazem com que os recrutadores em Angola o ignorem sem sequer ler até ao fim!
                  </span>
                ) : score < 75 ? (
                  <span className="text-amber-300">
                    <strong>Nível Médio:</strong> Tens boas intenções, mas perdes oportunidades valiosas por faltar estratégia visual, frases de impacto e preparação para a entrevista.
                  </span>
                ) : (
                  <span className="text-emerald-300">
                    <strong>Bom nível!</strong> Contudo, para te destacares da concorrência brutal em Luanda, o Guia do Miranda vai levar o teu perfil para o topo dos recrutadores.
                  </span>
                )}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#080512] border border-purple-900/40 text-left space-y-2">
              <div className="text-xs font-bold text-purple-300 uppercase tracking-wider">
                A Solução Imediata do Miranda:
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Com o <strong>Guia Completo para Criar um Currículo de Alto Impacto em Angola</strong>, irás corrigir todas estas falhas hoje e passar a ser notado(a) pelas melhores empresas por apenas <strong>5.000 Kz</strong>.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handleReset}
                className="px-4 py-3 rounded-full border border-purple-900/50 text-slate-300 text-xs font-semibold hover:bg-purple-950/60 transition-colors flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5 text-purple-400" />
                <span>Refazer Teste</span>
              </button>
              <button
                onClick={() => {
                  onClose();
                  onCtaClick();
                }}
                className="flex-1 py-3.5 px-6 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-display font-bold text-xs uppercase tracking-wider transition-all shadow-lg"
              >
                Garantir o Meu Guia (5.000 KZ)
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
