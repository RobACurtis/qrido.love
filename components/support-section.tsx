'use client';

import { useState } from 'react';
import { Heart, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TipAmount } from '@/lib/stripe';
import { trackTipStarted } from '@/lib/analytics';

const tipOptions = [
  { amount: 'small' as TipAmount, label: '$3' },
  { amount: 'medium' as TipAmount, label: '$5' },
  { amount: 'large' as TipAmount, label: '$10' },
];

export function SupportSection() {
  const [isLoading, setIsLoading] = useState<TipAmount | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleTip = async (amount: TipAmount) => {
    setIsLoading(amount);
    setError(null);

    trackTipStarted(amount, 'section');

    try {
      const response = await fetch('/api/create-checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ amount }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create checkout session');
      }

      window.location.href = data.url;
    } catch (err) {
      console.error('Checkout error:', err);
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setIsLoading(null);
    }
  };

  return (
    <section className="py-4 md:py-8">
      <div className="max-w-2xl mx-auto text-center">
        <div className="bg-card rounded-2xl border border-border p-8 md:p-10 shadow-sm">
          <div className="w-14 h-14 mx-auto mb-5 bg-accent/10 rounded-full flex items-center justify-center">
            <Heart className="w-7 h-7 text-accent" />
          </div>

          <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-3">
            Support This Tool
          </h2>

          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            If QRIDO helped you create the perfect QR code for your special day,
            consider supporting its development.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {tipOptions.map((option) => (
              <Button
                key={option.amount}
                onClick={() => handleTip(option.amount)}
                disabled={isLoading !== null}
                variant="outline"
                size="lg"
                className="min-w-[100px]"
              >
                {isLoading === option.amount ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  option.label
                )}
              </Button>
            ))}
          </div>

          {error && (
            <p className="mt-4 text-sm text-red-500">{error}</p>
          )}

          <p className="text-xs text-muted-foreground mt-6">
            Secure payment powered by Stripe
          </p>
        </div>
      </div>
    </section>
  );
}
