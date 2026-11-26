/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { HeaderBar } from './components/HeaderBar';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { TransformationSection } from './components/TransformationSection';
import { BenefitsSection } from './components/BenefitsSection';
import { SocialProofSection } from './components/SocialProofSection';
import { PricingSection } from './components/PricingSection';
import { GuaranteeSection } from './components/GuaranteeSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';

// Modals & Interactive Widgets
import { CheckoutModal } from './components/CheckoutModal';
import { PreviewModal } from './components/PreviewModal';
import { ResumeQuizModal } from './components/ResumeQuizModal';
import { LiveSalesPopup } from './components/LiveSalesPopup';
import { PaymentInstructionPage } from './components/PaymentInstructionPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'payment'>('landing');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  const handleOpenCheckout = () => {
    setIsPreviewOpen(false);
    setIsQuizOpen(false);
    setIsCheckoutOpen(false);
    setCurrentPage('payment');
  };

  const handleOpenPreview = () => {
    setIsPreviewOpen(true);
  };

  const handleOpenQuiz = () => {
    setIsQuizOpen(true);
  };

  if (currentPage === 'payment') {
    return <PaymentInstructionPage onBack={() => setCurrentPage('landing')} />;
  }

  return (
    <div id="top" className="min-h-screen bg-[#080C14] text-slate-100 font-sans selection:bg-[#D4AF37] selection:text-slate-950">
      
      {/* Sticky Urgency Header Bar */}
      <HeaderBar onCtaClick={handleOpenCheckout} />

      <main className="relative">
        {/* 1 & 2. Headline forte + Subheadline + Capa 3D do eBook */}
        <HeroSection 
          onCtaClick={handleOpenCheckout} 
          onOpenPreview={handleOpenPreview}
          onOpenQuiz={handleOpenQuiz}
        />

        {/* 3. Bloco de Agitação do Problema (Dores em Angola) */}
        <ProblemSection />

        {/* 4. Bloco de Transformação / Promessa (Antes vs Depois) */}
        <TransformationSection onCtaClick={handleOpenCheckout} />

        {/* 5. Lista de Benefícios / Bullets (13 Entregáveis com ✓) */}
        <BenefitsSection onCtaClick={handleOpenCheckout} />

        {/* 6. Prova Social / Autoridade (Depoimentos em Angola) */}
        <SocialProofSection />

        {/* 9. Preço com Ancoragem (Valor "De 15.000 Kz por 5.000 Kz" + Custo Desemprego) */}
        <PricingSection onCtaClick={handleOpenCheckout} />

        {/* 10. Garantia de Satisfação (7 Dias Risco Zero em Angola) */}
        <GuaranteeSection />

        {/* 12. Perguntas Frequentes (FAQ Accordion) */}
        <FaqSection />

        {/* 13. CTA Final com Urgência / Escassez */}
        <FinalCtaSection onCtaClick={handleOpenCheckout} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Interactive Popups */}
      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
      />

      <PreviewModal 
        isOpen={isPreviewOpen} 
        onClose={() => setIsPreviewOpen(false)} 
        onCtaClick={handleOpenCheckout}
      />

      <ResumeQuizModal 
        isOpen={isQuizOpen} 
        onClose={() => setIsQuizOpen(false)} 
        onCtaClick={handleOpenCheckout}
      />

      {/* Real-time Sales Social Proof Notification Popup */}
      <LiveSalesPopup onCtaClick={handleOpenCheckout} />

    </div>
  );
}

