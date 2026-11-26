import React, { useState, useEffect } from 'react';
import { VolumeX, Play, ArrowRight, BookOpen, ShieldCheck, Sparkles } from 'lucide-react';
import ebookCoverMain from '../assets/images/ebook_cover_main_1785760312352.jpg';

interface HeroSectionProps {
  onCtaClick: () => void;
  onOpenPreview: () => void;
  onOpenQuiz: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onCtaClick, onOpenPreview, onOpenQuiz }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [viewers, setViewers] = useState(1266);

  const YOUTUBE_VIDEO_ID = 'mAwCejUNAIg';

  useEffect(() => {
    const interval = setInterval(() => {
      setViewers((prev) => {
        // Random change between -6 and +6 (excluding 0)
        const delta = Math.floor(Math.random() * 13) - 6;
        const change = delta === 0 ? 3 : delta;
        const next = prev + change;
        if (next < 1230) return 1230 + Math.floor(Math.random() * 8);
        if (next > 1298) return 1298 - Math.floor(Math.random() * 8);
        return next;
      });
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  const formatNumber = (num: number) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  };

  const handleStartVideo = () => {
    setIsPlaying(true);
  };

  return (
    <section className="relative pt-4 pb-8 sm:pt-8 sm:pb-12 bg-[#07050d] text-slate-100 overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-3xl mx-auto px-4 relative z-10 text-center space-y-5">
        
        {/* Pill Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#110b24] border border-purple-800/50 text-purple-200 text-[11px] sm:text-xs font-semibold tracking-wider uppercase shadow-md">
          <BookOpen className="w-3.5 h-3.5 text-purple-400" />
          <span>EBOOK DIGITAL EM PDF • ENTREGA IMEDIATA EM ANGOLA</span>
        </div>

        {/* Main Headline */}
        <h1 className="font-display text-2xl sm:text-4xl md:text-5xl text-white font-extrabold leading-[1.25] tracking-tight max-w-3xl mx-auto">
          Descobre o Método Que Transformou o Meu Currículo Num <span className="text-purple-400">Íman de Convites</span> para Entrevistas de emprego em Angola.
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-sans max-w-2xl mx-auto pt-1">
          <strong className="text-amber-400 font-bold uppercase tracking-wide">Atenção.</strong> Você vai ter acesso agora aos melhores e mais graduados segredos e estratégias para aumentar no mínimo <span className="text-purple-300 font-semibold">200% de chances</span> de ser contratado ou encontrar emprego em Angola.
        </p>

        {/* VSL Video Container */}
        <div className="relative my-4 rounded-2xl overflow-hidden border border-purple-800/50 bg-[#0f0b21] shadow-[0_15px_50px_rgba(0,0,0,0.9)] aspect-video max-w-2xl mx-auto group">
          {!isPlaying ? (
            <div 
              onClick={handleStartVideo}
              className="relative w-full h-full bg-gradient-to-t from-[#090614] via-[#140d2d] to-[#1c133a] flex flex-col items-center justify-center p-4 sm:p-6 text-center cursor-pointer group"
            >
              {/* Thumbnail background image from YouTube */}
              <img 
                src={`https://img.youtube.com/vi/${YOUTUBE_VIDEO_ID}/hqdefault.jpg`}
                alt="Apresentação VSL"
                className="absolute inset-0 w-full h-full object-cover opacity-45 group-hover:scale-105 transition-transform duration-500"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#07050d] via-purple-950/60 to-black/70"></div>

              {/* Presenter Tag */}
              <div className="relative z-10 space-y-2 mb-2">
                <div className="text-[10px] sm:text-xs text-purple-200 font-mono tracking-widest uppercase bg-purple-950/90 px-3 py-1 rounded-full border border-purple-600/50 inline-block shadow-lg">
                  VÍDEO DE VENDAS • ASSISTA AQUI
                </div>
              </div>

              {/* Click to Play Overlay */}
              <div className="relative z-20 bg-purple-900/90 backdrop-blur-md rounded-2xl border-2 border-purple-400/80 p-4 sm:p-6 transition-all group-hover:scale-105 shadow-[0_0_40px_rgba(168,85,247,0.7)] max-w-md mx-auto">
                <p className="font-display text-lg sm:text-2xl text-white tracking-wide uppercase font-extrabold">
                  Clique aqui para reproduzir o vídeo
                </p>

                <div className="my-2.5 p-3.5 rounded-full bg-purple-950/90 text-white border border-purple-400/60 w-14 h-14 mx-auto flex items-center justify-center shadow-inner">
                  <Play className="w-7 h-7 text-purple-200 fill-purple-200 ml-1 animate-pulse" />
                </div>

                <p className="font-display text-xs sm:text-sm text-purple-100 tracking-wide uppercase font-semibold flex items-center justify-center gap-1.5">
                  <VolumeX className="w-4 h-4 text-purple-300" />
                  <span>O vídeo será reproduzido nesta página com som</span>
                </p>
              </div>
            </div>
          ) : (
            <iframe
              src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1&playsinline=1&controls=1`}
              title="Vídeo de Vendas - VSL"
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
            ></iframe>
          )}
        </div>

        {/* Live Watchers Counter */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#130d29] border border-purple-900/50 text-slate-300 text-xs font-mono shadow-inner transition-all duration-500">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></span>
            <span className="text-white font-semibold transition-all duration-300">{formatNumber(viewers)} pessoas</span> a assistir agora
          </div>
        </div>

        {/* Ebook Product Cover Highlight */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 p-4 sm:p-5 rounded-2xl bg-[#0d091a]/80 border border-purple-800/40 shadow-xl max-w-2xl mx-auto">
          <div className="relative w-36 sm:w-44 flex-shrink-0 group">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg blur opacity-40 group-hover:opacity-75 transition duration-500"></div>
            <img 
              src={ebookCoverMain} 
              alt="O Guia Completo para Criar um Currículo de Alto Impacto" 
              className="relative rounded-lg shadow-2xl object-cover w-full h-auto border border-purple-500/30"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="text-left space-y-2">
            <h3 className="font-display font-bold text-white text-base sm:text-lg uppercase leading-snug">
              Livro Digital em Alta Definição (PDF)
            </h3>
            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              30+ páginas práticas com estrutura de currículo, exemplos de "certo vs. errado", verbos de impacto e preparação para 30 perguntas de entrevista em Angola.
            </p>
            <div className="flex items-center gap-2 text-xs text-purple-300 font-semibold pt-1">
              <ShieldCheck className="w-4 h-4 text-purple-400" />
              <span>Acesso imediato no WhatsApp e E-mail</span>
            </div>
          </div>
        </div>

        {/* Main Purple CTA Button */}
        <div className="pt-2 max-w-md mx-auto">
          <button
            onClick={onCtaClick}
            className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-500 hover:to-indigo-500 text-white font-display font-bold text-xl sm:text-2xl uppercase tracking-wider transition-all duration-300 shadow-[0_0_35px_rgba(168,85,247,0.5)] flex items-center justify-center gap-3 group border border-purple-400/30"
          >
            <span>GARANTIR MEU EBOOK AGORA</span>
            <ArrowRight className="w-6 h-6 transform group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};
