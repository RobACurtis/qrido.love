import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { BucketTier, BUCKET_TIERS, isPaidTier } from "@/lib/bucket-tiers";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-12-15.clover",
});

interface CheckoutRequest {
  tier: BucketTier;
  bucketName?: string; // For new bucket creation
  bucketId?: string; // For upgrading existing bucket
  userId: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: CheckoutRequest = await request.json();
    const { tier, bucketName, bucketId, userId } = body;

    if (!tier || !userId) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (!isPaidTier(tier)) {
      return NextResponse.json(
        { error: "Cannot checkout for free tier" },
        { status: 400 }
      );
    }

    // Must have either bucketName (new) or bucketId (upgrade)
    if (!bucketName && !bucketId) {
      return NextResponse.json(
        { error: "Must provide bucketName or bucketId" },
        { status: 400 }
      );
    }

    const tierConfig = BUCKET_TIERS[tier];
    const origin = request.headers.get("origin") || "http://localhost:3000";

    // Create Stripe Checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: `Photo Bucket - ${tierConfig.name}`,
              description: `${tierConfig.photoLimit} photos, ${tierConfig.expiryDays === 365 ? "1 year" : `${tierConfig.expiryDays} days`} storage`,
            },
            unit_amount: tierConfig.price,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: bucketId
        ? `${origin}/buckets/${bucketId}/success?session_id={CHECKOUT_SESSION_ID}`
        : `${origin}/buckets/new/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: bucketId
        ? `${origin}/buckets/${bucketId}`
        : `${origin}/buckets/new`,
      metadata: {
        userId,
        tier,
        bucketId: bucketId || "",
        bucketName: bucketName || "",
        action: bucketId ? "upgrade" : "create",
      },
    });

    return NextResponse.json({
      url: session.url,
      sessionId: session.id,
    });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
