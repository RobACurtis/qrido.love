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
      <section className="bg-muted/50 border-t border-border">
        <div className="mx-auto max-w-4xl px-6 py-8 text-center">
          <p className="text-accent font-medium">✓ Thanks for subscribing!</p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-muted/50 border-t border-border">
      <div className="mx-auto max-w-4xl px-6 py-8">
        <div className="text-center mb-6">
          <h2 className="font-serif text-xl font-medium text-gray-900 mb-2">
            Get Wedding QR Tips
          </h2>
          <p className="text-gray-600">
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
              className="flex-1 px-3 py-2 border border-border rounded focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
            />
            <Button
              type="submit"
              disabled={!email.trim() || isSubmitting}
              className="bg-accent hover:bg-accent/90 text-accent-foreground sm:shrink-0"
            >
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                'Subscribe'
              )}
            </Button>
          </div>
          <p className="text-xs text-gray-500 text-center mt-3">
            Unsubscribe at any time. We respect your privacy.
          </p>
        </form>
      </div>
    </section>
  );
}