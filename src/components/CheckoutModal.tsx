import React from 'react';
import { X, MessageCircle, Sparkles } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleWhatsAppOrder = () => {
    const text = encodeURIComponent(
      `Olá Miranda! Gostaria de adquirir o *Guia Completo para Criar um Currículo de Alto Impacto em Angola* por 5.000 Kz.`
    );
    window.open(`https://wa.me/244923000000?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div 
        className="relative w-full max-w-xl bg-[#0d0a17] border border-purple-800/50 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden my-8 text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header banner */}
        <div className="p-6 bg-[#130d29] border-b border-purple-800/40 flex items-start justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-900/40 border border-purple-700/50 text-purple-300 text-[10px] font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3 h-3 text-purple-400" />
              <span>Acesso Imediato ao PDF Digital</span>
            </div>
            <h3 className="text-lg sm:text-2xl font-extrabold font-display uppercase text-white tracking-wide">
              GARANTIR A MINHA VAGA (5.000 KZ)
            </h3>
            <p className="text-xs text-slate-300 font-sans mt-0.5">
              Insira os teus dados abaixo para libertar o livro e bónus no teu WhatsApp/E-mail.
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-purple-950/80 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 font-sans text-center">
          <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
            <MessageCircle className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <h4 className="text-xl font-bold font-display text-white uppercase tracking-wide">
              Finalizar Pedido no WhatsApp
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
              Clica no botão abaixo para entrar em contacto direto no WhatsApp e receber o teu Ebook em PDF imediatamente.
            </p>
          </div>

          <button
            onClick={handleWhatsAppOrder}
            className="w-full py-4 px-6 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-base uppercase tracking-wider transition-all shadow-[0_0_25px_rgba(16,185,129,0.4)] flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Falar com Miranda no WhatsApp Agora</span>
          </button>
        </div>
      </div>
    </div>
  );
};
