import { Metadata } from 'next';
import Link from 'next/link';
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { EmailSignupSection } from "@/components/email-signup-section";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, Shield, Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about QR I DO - the free wedding QR code generator. Create beautiful, customizable QR codes for your wedding invitations, RSVPs, and special moments.',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-medium text-foreground mb-6">
            Beautiful QR codes for your wedding
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            QR I DO was created to help couples share their special moments with ease.
            We believe wedding planning should be simple, which is why our tool is
            completely free and requires no signup.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                <Heart className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-serif text-xl font-medium text-foreground mb-2">
                Made with Love
              </h3>
              <p className="text-muted-foreground">
                Every feature is designed with couples in mind. From wedding-themed
                colors to elegant icons, we focus on what matters to you.
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-serif text-xl font-medium text-foreground mb-2">
                Simple & Fast
              </h3>
              <p className="text-muted-foreground">
                No complicated settings or confusing options. Just enter your link,
                choose your style, and download. It takes seconds.
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                <Shield className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-serif text-xl font-medium text-foreground mb-2">
                Private & Secure
              </h3>
              <p className="text-muted-foreground">
                Your QR codes are generated in your browser. We never store or track
                your data. Your privacy is our priority.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground text-center mb-12">
            How it works
          </h2>

          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-medium">
                1
              </div>
              <div>
                <h3 className="font-serif text-xl font-medium text-foreground mb-2">
                  Enter your link or information
                </h3>
                <p className="text-muted-foreground">
                  Paste any URL - your wedding website, RSVP form, photo gallery,
                  registry, or anything else you want to share with guests.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-medium">
                2
              </div>
              <div>
                <h3 className="font-serif text-xl font-medium text-foreground mb-2">
                  Customize your design
                </h3>
                <p className="text-muted-foreground">
                  Choose from 10 elegant wedding colors and add a beautiful icon
                  to match your wedding theme. Preview your design in real-time.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-medium">
                3
              </div>
              <div>
                <h3 className="font-serif text-xl font-medium text-foreground mb-2">
                  Download and share
                </h3>
                <p className="text-muted-foreground">
                  Download your QR code as a high-quality PNG file. Add it to your
                  invitations, place cards, signage, or anywhere else you need.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-primary">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-primary-foreground mb-6">
            Ready to create your QR code?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            It only takes a few seconds. No signup, no fees, just beautiful
            QR codes for your wedding.
          </p>
          <Button asChild size="lg" className="bg-background text-foreground hover:bg-background/90 rounded-full px-8 py-6">
            <Link href="/">
              Create Your QR Code
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>

      <EmailSignupSection />
      <Footer />
    </main>
  );
}
