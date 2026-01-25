'use client';

import { useState, useEffect } from 'react';
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
// import { FeaturesSection } from "@/components/features-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
// import { TestimonialsSection } from "@/components/testimonials-section"
import { CTASection } from "@/components/cta-section"
import { EmailSignupSection } from "@/components/email-signup-section"
import { Footer } from "@/components/footer"
import { EmailSignupPopup } from "@/components/email-signup-popup"

export default function Home() {
  const [showEmailPopup, setShowEmailPopup] = useState(false);

  useEffect(() => {
    // Show popup after 5 seconds if user hasn't subscribed
    const hasSubscribed = localStorage.getItem('hasSubscribedToEmail');
    
    if (!hasSubscribed) {
      const timer = setTimeout(() => {
        setShowEmailPopup(true);
      }, 5000);
      
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClosePopup = () => {
    setShowEmailPopup(false);
  };

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      {/* <FeaturesSection /> */}
      <HowItWorksSection />
      {/* <TestimonialsSection /> */}
      <CTASection />
      <EmailSignupSection />
      <Footer />
      
      <EmailSignupPopup 
        isOpen={showEmailPopup} 
        onClose={handleClosePopup} 
      />
    </main>
  )
}
