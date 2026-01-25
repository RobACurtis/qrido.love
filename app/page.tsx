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
    // Check if user has subscribed or recently closed the popup
    const hasSubscribed = localStorage.getItem('hasSubscribedToEmail');
    const popupClosedAt = localStorage.getItem('emailPopupClosedAt');
    
    if (!hasSubscribed && !popupClosedAt) {
      const timer = setTimeout(() => {
        setShowEmailPopup(true);
      }, 5000);
      
      return () => clearTimeout(timer);
    } else if (!hasSubscribed && popupClosedAt) {
      // Check if 24 hours have passed since popup was closed
      const closedTime = parseInt(popupClosedAt);
      const now = Date.now();
      const twentyFourHours = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
      
      if (now - closedTime > twentyFourHours) {
        // Remove the close timestamp and show popup again after 5 seconds
        localStorage.removeItem('emailPopupClosedAt');
        const timer = setTimeout(() => {
          setShowEmailPopup(true);
        }, 5000);
        
        return () => clearTimeout(timer);
      }
    }
  }, []);

  const handleClosePopup = () => {
    setShowEmailPopup(false);
    // Store timestamp when popup was closed
    localStorage.setItem('emailPopupClosedAt', Date.now().toString());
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
