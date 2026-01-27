'use client';

import { useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, Heart, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { trackTipCompleted } from '@/lib/analytics';

function SuccessContent() {
  const searchParams = useSearchParams();
  const amount = searchParams.get('amount');

  useEffect(() => {
    // Track the successful tip
    if (amount) {
      trackTipCompleted(parseFloat(amount));
    }
  }, [amount]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="max-w-md w-full text-center">
        {/* Success icon */}
        <div className="w-20 h-20 mx-auto mb-6 bg-green-500/10 rounded-full flex items-center justify-center">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>

        {/* Thank you message */}
        <h1 className="text-2xl font-semibold text-foreground mb-3">
          Thank You!
        </h1>

        {amount && (
          <p className="text-lg text-muted-foreground mb-2">
            Your ${amount} tip means the world to us.
          </p>
        )}

        <p className="text-muted-foreground mb-8">
          Your support helps keep QRIDO free for couples everywhere.
          Wishing you all the best on your special day!
        </p>

        {/* Heart decoration */}
        <div className="flex justify-center gap-1 mb-8">
          <Heart className="w-5 h-5 text-accent fill-accent" />
          <Heart className="w-5 h-5 text-accent fill-accent" />
          <Heart className="w-5 h-5 text-accent fill-accent" />
        </div>

        {/* Back button */}
        <Link href="/">
          <Button size="lg" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Create Another QR Code
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center p-4 bg-background">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 mx-auto mb-6 bg-green-500/10 rounded-full flex items-center justify-center">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h1 className="text-2xl font-semibold text-foreground mb-3">
            Thank You!
          </h1>
        </div>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}
