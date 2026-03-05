import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Learn how QRIDO protects your privacy and handles your data. We prioritize your privacy when creating wedding QR codes.',
  robots: {
    index: true,
    follow: true,
  },
};
import { ArrowLeft } from 'lucide-react';
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";

export default function PrivacyPage() {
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
              Privacy Policy
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Your privacy matters to us. Learn how we protect and handle your information.
            </p>
          </div>

          <div className="bg-card rounded-xl border border-border p-8 md:p-12 shadow-sm">
            <div className="prose prose-slate max-w-none dark:prose-invert">
              <div className="space-y-8 text-foreground">
                <div>
                  <h2 className="text-2xl font-semibold mb-4">Information We Collect</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    QRIDO is designed with privacy in mind. When you use our QR code generator:
                  </p>
                  <ul className="list-disc pl-6 mt-4 space-y-2 text-muted-foreground">
                    <li><strong>Account Information:</strong> When you create an account, we collect your name, email address, password, and optionally your wedding date</li>
                    <li><strong>Saved QR Codes:</strong> If you're logged in, we store your QR code configurations (URLs, text, colors, styles) so you can access them later</li>
                    <li><strong>QR Generation:</strong> QR codes are generated locally in your browser - the visual QR code itself is not transmitted to our servers</li>
                    <li>Email addresses when you subscribe to our newsletter or contact us</li>
                    <li>Name and message content when you use our contact form</li>
                    <li>We collect analytics data including page views, QR code generation events, and download/share actions to improve our service</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-semibold mb-4">How We Use Information</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Any information we collect is used solely to:
                  </p>
                  <ul className="list-disc pl-6 mt-4 space-y-2 text-muted-foreground">
                    <li>Improve the functionality and user experience of our website</li>
                    <li>Send you wedding QR code tips and updates if you subscribe to our newsletter</li>
                    <li>Respond to your inquiries when you contact us through our contact form</li>
                    <li>Monitor and analyze usage patterns to enhance our services</li>
                    <li>Ensure the security and proper functioning of our website</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-semibold mb-4">Data Security</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We implement appropriate security measures to protect against unauthorized access, 
                    alteration, disclosure, or destruction of information. Since QR code generation 
                    happens locally in your browser, your QR code content never leaves your device 
                    unless you choose to share it.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-semibold mb-4">Email Communications</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    If you subscribe to our newsletter, we will send you wedding QR code tips and 
                    updates. You can unsubscribe at any time using the link provided in our emails. 
                    We use Resend as our email service provider to manage and send these communications.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-semibold mb-4">Third-Party Services</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We use the following third-party services:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li><strong>Firebase (Google):</strong> We use Firebase Authentication to manage user accounts and Firebase Firestore to store your profile and saved QR codes. Your data is stored securely on Google's servers. For more information, see <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent/80 underline">Firebase Privacy Policy</a>.</li>
                    <li><strong>Google Analytics 4:</strong> We use Google Analytics to understand how visitors interact with our website. This includes tracking page views and anonymous usage events (such as when a QR code is generated or downloaded). Google Analytics may collect information like your IP address, browser type, and device information. You can opt out using the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent/80 underline">Google Analytics Opt-out Browser Add-on</a>.</li>
                    <li><strong>Vercel Analytics:</strong> We use Vercel Analytics for performance monitoring and basic visitor insights.</li>
                    <li><strong>Resend:</strong> We use Resend for email communications, including newsletter delivery and contact form responses.</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-semibold mb-4">Cookies & Local Storage</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We may use cookies and similar technologies to enhance your experience on our 
                    website. We also use local storage in your browser to remember if you've already 
                    subscribed to our newsletter to avoid showing you the signup popup repeatedly. 
                    You can control cookie preferences and clear local storage through your browser settings.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-semibold mb-4">Your Rights</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    You have the right to:
                  </p>
                  <ul className="list-disc pl-6 mt-4 space-y-2 text-muted-foreground">
                    <li>Access and download your personal data</li>
                    <li>Delete your saved QR codes at any time from your profile</li>
                    <li>Request deletion of your account and all associated data by contacting us</li>
                    <li>Unsubscribe from marketing emails at any time</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-semibold mb-4">Changes to Privacy Policy</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We may update this privacy policy from time to time. Any changes will be posted 
                    on this page with an updated effective date. We encourage you to review this 
                    policy periodically.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    If you have any questions about this privacy policy or our data practices, 
                    please feel free to contact us through our{' '}
                    <Link href="/contact" className="text-accent hover:text-accent/80 underline">
                      contact page
                    </Link>.
                  </p>
                </div>

                <div className="pt-6 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    Last updated: March 2, 2026
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}