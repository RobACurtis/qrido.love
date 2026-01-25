import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with QRIDO for support with your wedding QR codes. We\'re here to help make your special day perfect.',
  openGraph: {
    title: 'Contact QRIDO | Wedding QR Code Support',
    description: 'Need help with your wedding QR codes? Contact our team for support and guidance.',
  },
};
import { ArrowLeft } from 'lucide-react';
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/contact-form";
import { EmailSignupSection } from "@/components/email-signup-section";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          {/* Back Link */}
          <div className="mb-8">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </Button>
          </div>

          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="font-serif text-4xl md:text-5xl font-medium text-foreground mb-4">
              Get in Touch
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Have a question about QRIDO or need help with your wedding QR codes? We'd love to hear from you.
            </p>
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-sm">
              <ContactForm />
            </div>
          </div>

          {/* Contact Info */}
          <div className="text-center mt-12 pt-8 border-t border-border">
            <h2 className="font-serif text-xl font-medium mb-4">Other Ways to Reach Us</h2>
            <div className="text-muted-foreground space-y-2">
              <p>Response time: Usually within 24 hours</p>
              <p>We're here to make your wedding planning easier</p>
            </div>
          </div>
        </div>
      </section>

      <EmailSignupSection />
      <Footer />
    </main>
  );
}