export const BUCKET_TIERS = {
  free: {
    name: "Free",
    photoLimit: 100,
    expiryDays: 90,
    price: 0, // cents
    stripePriceId: null,
  },
  starter: {
    name: "Starter",
    photoLimit: 500,
    expiryDays: 365,
    price: 1500, // $15.00
    stripePriceId: process.env.STRIPE_PRICE_STARTER || null,
  },
  standard: {
    name: "Standard",
    photoLimit: 1000,
    expiryDays: 365,
    price: 3000, // $30.00
    stripePriceId: process.env.STRIPE_PRICE_STANDARD || null,
  },
  premium: {
    name: "Premium",
    photoLimit: 3000,
    expiryDays: 365,
    price: 6000, // $60.00
    stripePriceId: process.env.STRIPE_PRICE_PREMIUM || null,
  },
} as const;

export type BucketTier = keyof typeof BUCKET_TIERS;

export function getTierConfig(tier: BucketTier) {
  return BUCKET_TIERS[tier];
}

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(0)}`;
}

export function isPaidTier(tier: BucketTier): boolean {
  return tier !== "free";
}
