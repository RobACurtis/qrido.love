"use client";

import { useState } from "react";
import { X, ArrowUpCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TierSelector } from "@/components/tier-selector";
import { BucketTier } from "@/lib/bucket-tiers";
import { PhotoBucket } from "@/lib/bucket";

interface UpgradeModalProps {
  bucket: PhotoBucket;
  userId: string;
  isOpen: boolean;
  onClose: () => void;
}

export function UpgradeModal({
  bucket,
  userId,
  isOpen,
  onClose,
}: UpgradeModalProps) {
  const [selectedTier, setSelectedTier] = useState<BucketTier | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSelectTier = async (tier: BucketTier) => {
    if (tier === "free") return;

    setSelectedTier(tier);
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/bucket-checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          tier,
          bucketId: bucket.id,
          userId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create checkout session");
      }

      // Redirect to Stripe Checkout
      window.location.href = data.url;
    } catch (err) {
      console.error("Checkout error:", err);
      setError(err instanceof Error ? err.message : "Something went wrong");
      setLoading(false);
      setSelectedTier(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto py-8">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-card rounded-2xl border border-border shadow-xl w-full max-w-2xl mx-4 p-6 md:p-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          aria-label="Close"
          disabled={loading}
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
            <ArrowUpCircle className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-xl font-semibold text-foreground mb-2">
            Upgrade &ldquo;{bucket.name}&rdquo;
          </h2>
          <p className="text-muted-foreground text-sm">
            Get more photos and longer storage for your memories.
          </p>
        </div>

        {/* Error message */}
        {error && (
          <div className="mb-6 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm text-center">
            {error}
          </div>
        )}

        {/* Tier selector (excluding free tier) */}
        <TierSelector
          onSelectTier={handleSelectTier}
          showFree={false}
          currentTier={bucket.tier}
          loading={loading}
          selectedTier={selectedTier ?? undefined}
        />

        {/* Cancel button */}
        <div className="mt-6 text-center">
          <Button variant="ghost" onClick={onClose} disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Redirecting to checkout...
              </>
            ) : (
              "Cancel"
            )}
          </Button>
        </div>

        {/* Footer text */}
        <p className="text-center text-xs text-muted-foreground mt-4">
          Secure payment powered by Stripe
        </p>
      </div>
    </div>
  );
}
