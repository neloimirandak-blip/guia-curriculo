import React, { useState, useEffect } from 'react';
import { ShoppingBag, CheckCircle2, X } from 'lucide-react';

interface LiveSalesPopupProps {
  onCtaClick?: () => void;
}

export const LiveSalesPopup: React.FC<LiveSalesPopupProps> = ({ onCtaClick }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const notifications = [
    { name: "Mateus K.", location: "Luanda (Talatona)", time: "há 4 minutos" },
    { name: "Eurídice G.", location: "Benguela", time: "há 12 minutos" },
    { name: "António M.", location: "Huambo", time: "há 18 minutos" },
    { name: "Cleópatra P.", location: "Luanda (Viana)", time: "há 25 minutos" },
    { name: "Luzia S.", location: "Cabinda", time: "há 32 minutos" },
    { name: "Joaquim B.", location: "Lubango", time: "há 41 minutos" },
  ];

  useEffect(() => {
    // Initial display delay
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    // Hide after 6 seconds
    const hideTimer = setTimeout(() => {
      setIsVisible(false);
    }, 6000);

    // Show next notification after 18 seconds
    const nextTimer = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % notifications.length);
      setIsVisible(true);
    }, 18000);

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(nextTimer);
    };
  }, [isVisible, currentIndex]);

  if (!isVisible) return null;

  const current = notifications[currentIndex];

  return (
    <div className="fixed bottom-4 left-4 z-40 max-w-xs sm:max-w-sm w-auto animate-fade-in">
      <div 
        onClick={() => {
          if (onCtaClick) {
            onCtaClick();
          } else {
            window.location.href = 'https://www.kintu.org/product/35d30d45-34b8-4dc6-9a1d-0dc9a0d4beff';
          }
        }}
        className="relative p-3.5 pr-8 rounded-2xl bg-[#0e0a1a]/95 border border-purple-800/60 shadow-[0_10px_30px_rgba(0,0,0,0.8)] backdrop-blur-md flex items-center gap-3 text-slate-100 font-sans cursor-pointer hover:border-purple-500/80 transition-colors"
      >
        
        <button 
          onClick={(e) => {
            e.stopPropagation();
            setIsVisible(false);
          }}
          className="absolute top-2 right-2 text-slate-400 hover:text-white p-1 z-10"
        >
          <X className="w-3.5 h-3.5" />
        </button>

        <div className="w-9 h-9 rounded-full bg-purple-900 border border-purple-600/50 text-purple-200 flex items-center justify-center flex-shrink-0 shadow-md">
          <ShoppingBag className="w-4 h-4" />
        </div>

        <div className="text-xs">
          <div className="font-bold text-purple-300 flex items-center gap-1">
            <span>{current.name}</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 inline" />
          </div>
          <p className="text-slate-300 text-[11px] leading-snug">
            Acabou de adquirir o Guia em <strong className="text-white">{current.location}</strong>
          </p>
          <span className="text-[10px] text-slate-400 italic block mt-0.5">
            {current.time} via Multicaixa Express
          </span>
        </div>
      </div>
    </div>
  );
};
