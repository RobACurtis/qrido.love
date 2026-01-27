'use client';

import { useState } from 'react';
import { X, Heart, Loader2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TipAmount } from '@/lib/stripe';
import { trackTipStarted, trackTipSkipped } from '@/lib/analytics';

export type TipJarAction = 'download' | 'copy' | 'share' | 'tip';

interface TipJarModalProps {
  isOpen: boolean;
  onClose: () => void;
  action?: TipJarAction;
}

const tipOptions = [
  { amount: 'small' as TipAmount, label: '$3', description: 'A champagne toast' },
  { amount: 'medium' as TipAmount, label: '$5', description: 'A slice of cake' },
  { amount: 'large' as TipAmount, label: '$10', description: 'Catch the bouquet' },
];

const actionMessages: Record<TipJarAction, string> = {
  download: 'Downloaded!',
  copy: 'Copied!',
  share: 'Shared!',
  tip: 'Thank you!',
};

export function TipJarModal({ isOpen, onClose, action = 'download' }: TipJarModalProps) {
  const [isLoading, setIsLoading] = useState<TipAmount | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const successMessage = actionMessages[action];

  const handleTip = async (amount: TipAmount) => {
    setIsLoading(amount);
    setError(null);

    trackTipStarted(amount, 'modal');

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

      // Redirect to Stripe Checkout
      window.location.href = data.url;
    } catch (err) {
      console.error('Checkout error:', err);
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setIsLoading(null);
    }
  };

  const handleSkip = () => {
    trackTipSkipped();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleSkip}
      />

      {/* Modal */}
      <div className="relative bg-card rounded-2xl border border-border shadow-xl w-full max-w-md mx-4 p-6 animate-in fade-in zoom-in-95 duration-200">
        {/* Close button */}
        <button
          onClick={handleSkip}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Success badge - hide for direct tip action */}
        {action !== 'tip' && (
          <div className="flex justify-center mb-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-500/10 text-green-600 rounded-full text-sm font-medium">
              <Check className="w-4 h-4" />
              {successMessage}
            </div>
          </div>
        )}

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto mb-4 bg-accent/10 rounded-full flex items-center justify-center">
            <Heart className="w-8 h-8 text-accent" />
          </div>
          <h2 className="text-xl font-semibold text-foreground mb-2">
            Support This Tool
          </h2>
          <p className="text-muted-foreground text-sm">
            If QRIDO helped you create the perfect QR code for your special day,
            consider supporting its development.
          </p>
        </div>

        {/* Tip options */}
        <div className="space-y-3 mb-6">
          {tipOptions.map((option) => (
            <button
              key={option.amount}
              onClick={() => handleTip(option.amount)}
              disabled={isLoading !== null}
              className="w-full flex items-center justify-between p-4 rounded-xl border border-border bg-secondary/50 hover:bg-secondary hover:border-accent/50 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="flex items-center gap-3">
                <span className="text-lg font-semibold text-foreground">
                  {option.label}
                </span>
                <span className="text-sm text-muted-foreground">
                  {option.description}
                </span>
              </div>
              {isLoading === option.amount && (
                <Loader2 className="h-5 w-5 animate-spin text-accent" />
              )}
            </button>
          ))}
        </div>

        {/* Error message */}
        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm text-center">
            {error}
          </div>
        )}

        {/* Skip button */}
        <Button
          variant="ghost"
          className="w-full text-muted-foreground hover:text-foreground"
          onClick={handleSkip}
          disabled={isLoading !== null}
        >
          Not right now, thanks for the QR code!
        </Button>

        {/* Footer text */}
        <p className="text-center text-xs text-muted-foreground mt-4">
          Secure payment powered by Stripe
        </p>
      </div>
    </div>
  );
}
