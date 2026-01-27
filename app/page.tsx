'use client';

import { useState } from 'react';
import { HomepageHeader } from "@/components/homepage-header";
import { QRGenerator } from "@/components/qr-generator";
import { WhySection } from "@/components/why-section";
import { ExamplesSection } from "@/components/examples-section";
import { FAQSection } from "@/components/faq-section";
import { EmailSignupSection } from "@/components/email-signup-section";
import { SupportSection } from "@/components/support-section";
import { Footer } from "@/components/footer";
import { EmailSignupPopup } from "@/components/email-signup-popup";
import { ChevronDown } from 'lucide-react';

export default function Home() {
  const [showEmailPopup, setShowEmailPopup] = useState(false);

  const handleQRGenerated = () => {
    const hasSubscribed = localStorage.getItem('hasSubscribedToEmail');
    const popupClosedAt = localStorage.getItem('emailPopupClosedAt');

    if (hasSubscribed) return;

    if (popupClosedAt) {
      const closedTime = parseInt(popupClosedAt);
      const now = Date.now();
      const twentyFourHours = 24 * 60 * 60 * 1000;
      if (now - closedTime < twentyFourHours) return;
      localStorage.removeItem('emailPopupClosedAt');
    }

    setShowEmailPopup(true);
  };

  const handleClosePopup = () => {
    setShowEmailPopup(false);
    localStorage.setItem('emailPopupClosedAt', Date.now().toString());
  };

  const scrollToContent = () => {
    document.getElementById('learn-more')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen bg-background">
      <HomepageHeader />

      {/* Generator Section - Above the fold */}
      <section className="py-6 sm:py-8 md:py-12 min-h-[calc(100vh-80px)] flex flex-col">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex-1">
          {/* Compact headline for context */}
          <div className="text-center mb-6 sm:mb-8">
            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-medium text-foreground mb-2">
              Create your free QR code
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              No signup required · Download instantly
            </p>
          </div>

          {/* QR Generator */}
          <QRGenerator onGenerate={handleQRGenerated} />
        </div>

        {/* Scroll indicator - hidden on very small screens */}
        <div className="hidden sm:flex justify-center mt-8 pb-4">
          <button
            onClick={scrollToContent}
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            aria-label="Scroll to learn more"
          >
            <span className="text-xs">Learn more</span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </button>
        </div>
      </section>

      {/* Below the fold content - SEO friendly */}
      <div id="learn-more">
        <WhySection />
        <SupportSection />
        <ExamplesSection />
        <FAQSection />
        <EmailSignupSection />
      </div>

      <Footer />

      <EmailSignupPopup
        isOpen={showEmailPopup}
        onClose={handleClosePopup}
      />
    </main>
  );
}
