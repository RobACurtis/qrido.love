import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase-admin";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const sessionId = searchParams.get("sessionId");
  const userId = searchParams.get("userId");

  if (!sessionId || !userId) {
    return NextResponse.json(
      { error: "Missing sessionId or userId" },
      { status: 400 }
    );
  }

  try {
    // Find bucket by session ID
    const bucketsQuery = await adminDb
      .collection(`users/${userId}/buckets`)
      .where("stripeSessionId", "==", sessionId)
      .limit(1)
      .get();

    if (bucketsQuery.empty) {
      return NextResponse.json({
        status: "pending",
        message: "Waiting for payment confirmation...",
      });
    }

    const bucketDoc = bucketsQuery.docs[0];
    const bucketData = bucketDoc.data();

    if (bucketData.paymentStatus === "completed") {
      return NextResponse.json({
        status: "completed",
        bucketId: bucketDoc.id,
        bucket: {
          id: bucketDoc.id,
          name: bucketData.name,
          tier: bucketData.tier,
          photoLimit: bucketData.photoLimit,
        },
      });
    }

    return NextResponse.json({
      status: "pending",
      message: "Processing payment...",
    });
  } catch (error) {
    console.error("Error checking bucket status:", error);
    return NextResponse.json(
      { error: "Failed to check status" },
      { status: 500 }
    );
  }
}
