import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { adminDb } from "@/lib/firebase-admin";
import { BucketTier, getTierConfig } from "@/lib/bucket-tiers";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-12-15.clover",
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json(
      { error: "Missing stripe-signature header" },
      { status: 400 }
    );
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json(
      { error: "Invalid signature" },
      { status: 400 }
    );
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const metadata = session.metadata;

    if (!metadata) {
      console.error("No metadata in session");
      return NextResponse.json({ received: true });
    }

    const { userId, tier, bucketId, bucketName, action } = metadata;

    if (!userId || !tier) {
      console.error("Missing required metadata fields");
      return NextResponse.json({ received: true });
    }

    const tierConfig = getTierConfig(tier as BucketTier);
    const now = new Date().toISOString();
    const expiryDate = new Date(
      Date.now() + tierConfig.expiryDays * 24 * 60 * 60 * 1000
    ).toISOString();

    try {
      if (action === "upgrade" && bucketId) {
        // Check if already processed (idempotency)
        const bucketRef = adminDb.doc(`users/${userId}/buckets/${bucketId}`);
        const bucketDoc = await bucketRef.get();

        if (bucketDoc.exists) {
          const data = bucketDoc.data();
          if (data?.stripeSessionId === session.id && data?.paymentStatus === "completed") {
            console.log("Upgrade already processed:", session.id);
            return NextResponse.json({ received: true });
          }
        }

        // Upgrade existing bucket
        await bucketRef.update({
          tier,
          photoLimit: tierConfig.photoLimit,
          expiryDate,
          stripeSessionId: session.id,
          paymentStatus: "completed",
          paidAt: now,
        });

        console.log("Bucket upgraded:", bucketId, "to tier:", tier);
      } else if (action === "create" && bucketName) {
        // Check if bucket with this session ID already exists (idempotency)
        const existingQuery = await adminDb
          .collection(`users/${userId}/buckets`)
          .where("stripeSessionId", "==", session.id)
          .get();

        if (!existingQuery.empty) {
          console.log("Bucket already created for session:", session.id);
          return NextResponse.json({ received: true });
        }

        // Create new paid bucket
        const bucketRef = adminDb.collection(`users/${userId}/buckets`).doc();
        await bucketRef.set({
          name: bucketName,
          tier,
          photoLimit: tierConfig.photoLimit,
          expiryDate,
          createdAt: now,
          qrStyle: {
            styleId: "classic",
            colorName: "Gold",
            colorHex: "#C9A84C",
            iconId: null,
          },
          stripeSessionId: session.id,
          paymentStatus: "completed",
          paidAt: now,
        });

        console.log("New paid bucket created:", bucketRef.id);
      }
    } catch (err) {
      console.error("Error processing webhook:", err);
      return NextResponse.json(
        { error: "Failed to process payment" },
        { status: 500 }
      );
    }
  }

  return NextResponse.json({ received: true });
}
