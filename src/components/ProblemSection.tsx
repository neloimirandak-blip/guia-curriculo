import React from 'react';
import { Activity, CheckCircle, Target, XCircle } from 'lucide-react';

export const ProblemSection: React.FC = () => {
  return (
    <section className="py-8 sm:py-12 bg-[#07050d] text-slate-100 relative">
      <div className="max-w-3xl mx-auto px-4 space-y-6">
        
        {/* Tag Pill */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#130d29] border border-purple-800/50 text-purple-300 text-[11px] font-semibold tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-purple-500"></span>
            <span>PARA QUEM É</span>
          </div>
        </div>

        {/* Section Headline */}
        <div className="text-center space-y-3">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase text-white leading-tight">
            É PRA TI SE TU ESTÁS <br className="hidden sm:block" />
            <span className="text-purple-400">CANSADO DE ESPERAR OPORTUNIDADE.</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-xl mx-auto">
            Não é mais um curso genérico. Este é o sistema que eu uso aqui em Angola — do produto ao currículo, ao e-mail, ao WhatsApp. Tudo o que precisas pra fazer a primeira candidatura e ser contratado.
          </p>
        </div>

        {/* Cards "Para Quem É" */}
        <div className="space-y-4 pt-2">
          
          {/* Card 1 */}
          <div className="p-6 rounded-2xl bg-[#0d0a17] border border-purple-900/40 space-y-3 hover:border-purple-600/50 transition-colors shadow-lg">
            <div className="w-10 h-10 rounded-xl bg-purple-950/80 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Activity className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white font-sans">
              Cansado de entregar currículo
            </h3>
            <p className="text-sm text-slate-300 font-sans leading-relaxed">
              Tu fizeste a tua parte, mas o emprego não aparece. Queres parar de depender da sorte e construir o teu próprio currículo imbatível para o mercado de trabalho angolano.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-2xl bg-[#0d0a17] border border-purple-900/40 space-y-3 hover:border-purple-600/50 transition-colors shadow-lg">
            <div className="w-10 h-10 rounded-xl bg-purple-950/80 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <CheckCircle className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white font-sans">
              Queres sair da estagnação
            </h3>
            <p className="text-sm text-slate-300 font-sans leading-relaxed">
              Estás farto de pedir 5.000 Kz pra apanhar o táxi. Queres a tua renda, a tua independência financeira, sem dever explicações a ninguém.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-2xl bg-[#0d0a17] border border-purple-900/40 space-y-3 hover:border-purple-600/50 transition-colors shadow-lg">
            <div className="w-10 h-10 rounded-xl bg-purple-950/80 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white font-sans">
              Tens disciplina pra seguir
            </h3>
            <p className="text-sm text-slate-300 font-sans leading-relaxed">
              Tu não queres uma fórmula mágica. Sabes que vai dar trabalho — e estás disposto a seguir o método do começo ao fim.
            </p>
          </div>

        </div>

        {/* Card "Não É Para Ti Se" */}
        <div className="p-6 rounded-2xl bg-[#0d0a17] border border-pink-900/30 space-y-5">
          <div className="inline-block px-3 py-1 rounded-full bg-pink-950/80 border border-pink-800/40 text-pink-300 text-xs font-semibold tracking-wider uppercase">
            NÃO É PRA TI SE
          </div>

          <ul className="space-y-3 font-sans text-sm text-slate-300">
            <li className="flex items-start gap-3">
              <XCircle className="w-5 h-5 text-pink-500 flex-shrink-0 mt-0.5" />
              <span>Procuras ficar rico sem trabalhar — isto aqui exige disciplina.</span>
            </li>
            <li className="flex items-start gap-3">
              <XCircle className="w-5 h-5 text-pink-500 flex-shrink-0 mt-0.5" />
              <span>Não tens 30 minutos por dia pra dedicar ao método.</span>
            </li>
            <li className="flex items-start gap-3">
              <XCircle className="w-5 h-5 text-pink-500 flex-shrink-0 mt-0.5" />
              <span>Achas que 5.000 Kz é caro pra mudar a tua vida.</span>
            </li>
            <li className="flex items-start gap-3">
              <XCircle className="w-5 h-5 text-pink-500 flex-shrink-0 mt-0.5" />
              <span>Queres mais uma desculpa pra não começar nada.</span>
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
};

