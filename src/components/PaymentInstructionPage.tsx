import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck, Lock, Sparkles, CheckCircle2 } from 'lucide-react';

interface PaymentInstructionPageProps {
  onBack: () => void;
}

export const PaymentInstructionPage: React.FC<PaymentInstructionPageProps> = ({ onBack }) => {
  const CHECKOUT_URL = 'https://www.kintu.org/product/35d30d45-34b8-4dc6-9a1d-0dc9a0d4beff';
  const DRIVE_VIDEO_PREVIEW_URL = 'https://drive.google.com/file/d/1YtoGImdxmatsVB5gZTMVdIHrC5FHxSha/preview?autoplay=1';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-[#080C14] text-slate-100 font-sans selection:bg-purple-600 selection:text-white pb-16">
      
      {/* Top Header Navigation */}
      <header className="w-full bg-[#0e0a1a]/90 backdrop-blur-md border-b border-purple-900/40 sticky top-0 z-50 px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-300 hover:text-white px-3 py-1.5 rounded-full bg-purple-950/60 border border-purple-800/40 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-purple-400" />
            <span>Voltar ao Site</span>
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-[11px] font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Pagamento Seguro</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 pt-6 sm:pt-10 text-center space-y-6">
        
        {/* Title Badge & Headlines */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-900/40 border border-purple-700/50 text-purple-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-purple-400 animate-spin-slow" />
            <span>Passo a Passo de Pagamento</span>
          </div>

          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-white leading-tight tracking-tight max-w-2xl mx-auto">
            Aprenda Como Concluir o Seu <span className="text-purple-400">Pagamento</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto font-sans leading-relaxed">
            Assista ao vídeo curto abaixo de forma automática para ver o passo a passo simples de como fazer o pagamento e garantir o teu acesso imediato ao E-book.
          </p>
        </div>

        {/* Vertical Video Container */}
        <div className="pt-2 pb-2">
          <div className="relative w-full max-w-[320px] sm:max-w-[350px] aspect-[9/16] mx-auto rounded-2xl border-2 border-purple-500/60 shadow-[0_0_50px_rgba(168,85,247,0.35)] bg-black overflow-hidden">
            {/* Google Drive Preview Video with cropped top bar for clean display */}
            <iframe
              src="https://drive.google.com/file/d/1YtoGImdxmatsVB5gZTMVdIHrC5FHxSha/preview?autoplay=1"
              className="w-full h-[calc(100%+52px)] -mt-[52px] border-0"
              allow="autoplay; fullscreen; picture-in-picture"
              title="Vídeo de Instrução de Pagamento"
            />
          </div>
        </div>

        {/* CTA Button directly underneath video */}
        <div className="pt-2 space-y-4 max-w-md mx-auto">
          <a
            href={CHECKOUT_URL}
            target="_self"
            rel="noopener noreferrer"
            className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-emerald-500 via-emerald-600 to-emerald-500 hover:from-emerald-400 hover:to-emerald-500 text-white font-extrabold text-base sm:text-lg uppercase tracking-wider shadow-[0_0_35px_rgba(16,185,129,0.5)] transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-3 border border-emerald-300/40 active:scale-95"
          >
            <span>Ir Para o Checkout Agora</span>
            <ArrowRight className="w-5 h-5 text-emerald-100 animate-pulse" />
          </a>

          {/* Guarantee & Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400 pt-1">
            <div className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>Checkout 100% Seguro</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
              <span>Acesso Imediato em PDF</span>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
};
