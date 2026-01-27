import Stripe from 'stripe';

// Initialize Stripe with your secret key
// This should only be used in server-side code (API routes)
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-12-15.clover',
});

// Tip amount options in cents
export const TIP_AMOUNTS = {
  small: 300,   // $3
  medium: 500,  // $5
  large: 1000,  // $10
} as const;

export type TipAmount = keyof typeof TIP_AMOUNTS;

// Type for creating checkout sessions
export interface CreateCheckoutRequest {
  amount: TipAmount;
}

export interface CreateCheckoutResponse {
  url: string;
}
