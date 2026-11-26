import React from 'react';
import { Check, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';
import ebookDevicesBundle from '../assets/images/ebook_devices_bundle_1785760337027.jpg';

interface PricingSectionProps {
  onCtaClick: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onCtaClick }) => {
  return (
    <section id="pricing" className="py-8 sm:py-12 bg-[#07050d] text-slate-100 relative">
      <div className="max-w-3xl mx-auto px-4 space-y-6">
        
        {/* Outer Offer Box */}
        <div className="p-5 sm:p-7 rounded-3xl bg-[#0d0a17] border border-purple-800/50 space-y-5 shadow-2xl relative">
          
          {/* Pill Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/80 border border-purple-700/50 text-purple-200 text-xs font-semibold uppercase tracking-wider">
            ★ OFERTA ESPECIAL DO EBOOK • ANGOLA
          </div>

          {/* Headline */}
          <div className="space-y-2">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase text-white leading-tight">
              TUDO O QUE PRECISAS, <br />
              <span className="text-purple-400">POR 5.000 KZ.</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
              Acesso completo ao Ebook em PDF (30+ páginas), modelo editável de currículo no Canva e checklists práticos. Pagas uma vez 5.000 Kz e ficas com o livro para sempre.
            </p>
          </div>

          {/* Bundle Mockup Image */}
          <div className="rounded-2xl overflow-hidden border border-purple-800/50 shadow-2xl relative my-3 group">
            <img 
              src={ebookDevicesBundle} 
              alt="Pacote Completo: Ebook em livro 3D, computador e smartphone" 
              className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-3 right-3 bg-purple-950/90 border border-purple-500/60 text-purple-200 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-md shadow-lg">
              ACESSO EM TODOS OS DISPOSITIVOS
            </div>
          </div>

          {/* Checklist */}
          <ul className="space-y-2.5 font-sans text-sm text-slate-200 pt-1">
            <li className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-purple-600 text-white flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">
                ✓
              </div>
              <span><strong>Ebook completo do início ao fim</strong> — desde criar o currículo até ser contratado e crescer no primeiro emprego.</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-purple-600 text-white flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">
                ✓
              </div>
              <span><strong>Guia de entrevistas</strong> com vestuário, linguagem corporal e as 30 perguntas com respostas modelo.</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-purple-600 text-white flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">
                ✓
              </div>
              <span><strong>Templates e bónus práticos</strong> — modelo no Canva, scripts de e-mail/WhatsApp e checklists imprimíveis.</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-purple-600 text-white flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">
                ✓
              </div>
              <span><strong>Acesso permanente ao ficheiro PDF</strong> para ler no telemóvel, tablet ou computador.</span>
            </li>
          </ul>

          {/* Why 5.000 Kz Box */}
          <div className="p-5 rounded-2xl bg-[#090614] border border-purple-900/40 space-y-2 text-left">
            <h3 className="font-display text-lg text-white font-bold tracking-wide uppercase">
              PORQUÊ 5.000 KZ E NÃO 15.000 KZ?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
              Porque o objetivo é permitir que qualquer jovem ou profissional em Angola consiga ter acesso a um material de alta qualidade e transformar a sua carreira sem gastar uma fortuna.
            </p>
          </div>

          {/* Price Anchor Box */}
          <div className="p-6 rounded-2xl bg-[#090614] border border-purple-800/40 space-y-5 text-center">
            
            <div className="space-y-2 text-xs sm:text-sm text-slate-400 font-sans max-w-sm mx-auto">
              <div className="flex justify-between items-center">
                <span>Mentoria privada individual:</span>
                <span className="line-through text-slate-500 font-semibold">150.000 KZ /mês</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Consultorias de RH em Luanda:</span>
                <span className="line-through text-slate-500 font-semibold">50.000+ KZ</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Valor normal do livro:</span>
                <span className="line-through text-slate-500 font-semibold">15.000 KZ</span>
              </div>
            </div>

            <div className="pt-2 border-t border-purple-900/40 space-y-1">
              <div className="text-xs text-purple-300 font-mono tracking-widest uppercase">
                ↓ TU PAGAS HOJE APENAS
              </div>
              <div className="font-display text-5xl sm:text-6xl font-black text-purple-300 tracking-wide">
                5.000 <span className="text-2xl sm:text-3xl text-purple-400">KZ</span>
              </div>
              <div className="text-xs text-slate-400 font-sans">
                pagamento único • ficheiro PDF imediato
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={onCtaClick}
              className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-500 hover:to-indigo-500 text-white font-display font-bold text-xl uppercase tracking-wider transition-all shadow-[0_0_30px_rgba(168,85,247,0.5)] flex items-center justify-center gap-2 group"
            >
              <span>GARANTIR O MEU EBOOK AGORA</span>
              <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
            </button>

            <p className="text-[11px] text-slate-400 font-sans">
              Pagamento em Kwanzas • 100% seguro (Multicaixa Express & IBAN)
            </p>

          </div>

          {/* Guarantee Box */}
          <div className="p-5 rounded-2xl bg-[#080612] border border-dashed border-amber-500/40 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-amber-400 text-slate-950 font-display font-bold text-lg flex items-center justify-center flex-shrink-0 shadow-lg">
              7D
            </div>
            <p className="text-xs sm:text-sm text-slate-200 font-sans leading-relaxed">
              <strong className="text-amber-300">Garantia incondicional de 7 dias.</strong> Se em 7 dias ler o ebook e não ficar 100% satisfeito, devolvemos cada Kwanza — sem rodeios.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
