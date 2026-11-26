import React from 'react';
import { MessageCircle, Mail } from 'lucide-react';
import { BOOK_DETAILS } from '../data/landingData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050309] text-slate-400 py-12 border-t border-purple-900/30 font-sans text-xs">
      <div className="max-w-3xl mx-auto px-4 space-y-8">
        
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 text-center sm:text-left">
          
          <div className="space-y-2">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="text-sm font-extrabold text-white font-sans uppercase tracking-wider">
                CURRÍCULO DE ALTO IMPACTO
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              O Guia Completo para Criar um Currículo de Alto Impacto e Ser Contratado em Angola.
            </p>
          </div>

        </div>

        <div className="pt-6 border-t border-purple-900/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} Miranda - Todos os direitos reservados.
          </div>
          <div className="flex gap-4">
            <a href="#top" className="hover:text-purple-300 transition-colors">Voltar ao Topo</a>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">Termos de Uso</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">Política de Privacidade</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
