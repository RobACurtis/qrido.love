import { NextRequest, NextResponse } from 'next/server';
import { stripe, TIP_AMOUNTS, TipAmount } from '@/lib/stripe';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { amount } = body as { amount: TipAmount };

    // Validate the amount
    if (!amount || !TIP_AMOUNTS[amount]) {
      return NextResponse.json(
        { error: 'Invalid tip amount. Must be "small", "medium", or "large".' },
        { status: 400 }
      );
    }

    const amountInCents = TIP_AMOUNTS[amount];
    const amountInDollars = amountInCents / 100;

    // Get the base URL for redirects
    const origin = request.headers.get('origin') || 'http://localhost:3000';

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Support QRIDO',
              description: `Thank you for supporting this free QR code generator!`,
            },
            unit_amount: amountInCents,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${origin}/success?amount=${amountInDollars}`,
      cancel_url: `${origin}/?cancelled=true`,
      // Optional: collect billing address for tax purposes
      billing_address_collection: 'auto',
      // Submit type - use 'donate' for tip jar style
      submit_type: 'donate',
    });

    if (!session.url) {
      return NextResponse.json(
        { error: 'Failed to create checkout session' },
        { status: 500 }
      );
    }

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('Stripe checkout error:', error);

    if (error instanceof Error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    );
  }
}
