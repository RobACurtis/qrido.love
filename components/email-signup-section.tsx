'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { trackEmailSignup } from '@/lib/analytics';

export function EmailSignupSection() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/add-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: email.trim() }),
      });

      if (response.ok) {
        setIsSuccess(true);
        setEmail('');
        localStorage.setItem('hasSubscribedToEmail', 'true');
        trackEmailSignup('section');
      }
    } catch (err) {
      // Silent fail
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <section className="bg-primary">
        <div className="mx-auto max-w-4xl px-6 py-12 text-center">
          <p className="text-primary-foreground font-medium text-lg">✓ Thanks for subscribing!</p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-primary">
      <div className="mx-auto max-w-4xl px-6 py-12 md:py-16">
        <div className="text-center mb-6">
          <h2 className="font-serif text-2xl md:text-3xl font-medium text-primary-foreground mb-2">
            Get Wedding QR Tips
          </h2>
          <p className="text-primary-foreground/80">
            Subscribe for updates and inspiration for your special day.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              disabled={isSubmitting}
              className="flex-1 px-4 py-3 border-0 rounded-lg bg-white/90 text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-white focus:bg-white outline-none"
            />
            <Button
              type="submit"
              disabled={!email.trim() || isSubmitting}
              className="bg-background hover:bg-background/90 text-foreground sm:shrink-0 px-6 py-3 h-auto"
            >
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                'Subscribe'
              )}
            </Button>
          </div>
          <p className="text-xs text-primary-foreground/70 text-center mt-4">
            Unsubscribe at any time. We respect your privacy.
          </p>
        </form>
      </div>
    </section>
  );
}