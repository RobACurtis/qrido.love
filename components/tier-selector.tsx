"use client";

import { Check, Star } from "lucide-react";
import { BUCKET_TIERS, BucketTier, formatPrice } from "@/lib/bucket-tiers";
import { Button } from "@/components/ui/button";

interface TierSelectorProps {
  onSelectTier: (tier: BucketTier) => void;
  showFree?: boolean;
  currentTier?: BucketTier;
  loading?: boolean;
  selectedTier?: BucketTier;
}

export function TierSelector({
  onSelectTier,
  showFree = true,
  currentTier,
  loading = false,
  selectedTier,
}: TierSelectorProps) {
  const tiers = Object.entries(BUCKET_TIERS).filter(
    ([key]) => showFree || key !== "free"
  ) as [BucketTier, (typeof BUCKET_TIERS)[BucketTier]][];

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {tiers.map(([tierKey, tier]) => {
        const isCurrentTier = currentTier === tierKey;
        const isPopular = tierKey === "standard";
        const isSelected = selectedTier === tierKey;

        return (
          <div
            key={tierKey}
            className={`relative rounded-xl border-2 p-5 transition-all ${
              isSelected
                ? "border-primary bg-primary/5"
                : isPopular
                  ? "border-primary/50"
                  : "border-border"
            } ${isCurrentTier ? "opacity-60" : ""}`}
          >
            {isPopular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1">
                <Star className="w-3 h-3" />
                Most Popular
              </div>
            )}

            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-medium text-foreground text-lg">
                  {tier.name}
                </h3>
                <p className="text-2xl font-bold text-foreground mt-1">
                  {tier.price === 0 ? "Free" : formatPrice(tier.price)}
                </p>
              </div>
              {isSelected && (
                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                  <Check className="w-4 h-4 text-primary-foreground" />
                </div>
              )}
            </div>

            <ul className="space-y-2 mb-5 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary" />
                <span>
                  <strong className="text-foreground">{tier.photoLimit}</strong>{" "}
                  photos
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary" />
                <span>
                  {tier.expiryDays === 365 ? (
                    <>
                      <strong className="text-foreground">1 year</strong> storage
                    </>
                  ) : (
                    <>
                      <strong className="text-foreground">{tier.expiryDays}</strong>{" "}
                      days storage
                    </>
                  )}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary" />
                <span>Downloadable QR code</span>
              </li>
              {tierKey !== "free" && (
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary" />
                  <span>One-time payment</span>
                </li>
              )}
            </ul>

            <Button
              onClick={() => onSelectTier(tierKey)}
              disabled={isCurrentTier || loading}
              variant={isPopular ? "default" : "outline"}
              className="w-full"
            >
              {isCurrentTier
                ? "Current Plan"
                : loading && isSelected
                  ? "Processing..."
                  : tierKey === "free"
                    ? "Get Started"
                    : `Choose ${tier.name}`}
            </Button>
          </div>
        );
      })}
    </div>
  );
}
