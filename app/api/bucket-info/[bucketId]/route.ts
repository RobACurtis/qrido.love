import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase-admin";
import { getStorage } from "firebase-admin/storage";
import { getApps } from "firebase-admin/app";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ bucketId: string }> }
) {
  const { bucketId } = await params;

  if (!bucketId) {
    return NextResponse.json(
      { error: "Missing bucketId" },
      { status: 400 }
    );
  }

  try {
    // Find the bucket across all users (public access)
    // This requires searching all user buckets
    const usersSnapshot = await adminDb.collection("users").get();

    let bucketData: { name: string; photoLimit: number; tier: string; expiryDate: string } | null = null;

    for (const userDoc of usersSnapshot.docs) {
      const bucketDoc = await adminDb
        .doc(`users/${userDoc.id}/buckets/${bucketId}`)
        .get();

      if (bucketDoc.exists) {
        const data = bucketDoc.data();
        bucketData = {
          name: data?.name || "Photo Bucket",
          photoLimit: data?.photoLimit || 100,
          tier: data?.tier || "free",
          expiryDate: data?.expiryDate || "",
        };
        break;
      }
    }

    if (!bucketData) {
      return NextResponse.json(
        { error: "Bucket not found" },
        { status: 404 }
      );
    }

    // Check if bucket is expired
    if (bucketData.expiryDate) {
      const expiryDate = new Date(bucketData.expiryDate);
      if (expiryDate < new Date()) {
        return NextResponse.json({
          ...bucketData,
          photoCount: 0,
          isExpired: true,
          canUpload: false,
        });
      }
    }

    // Count photos in storage
    let photoCount = 0;
    try {
      const app = getApps()[0];
      const storage = getStorage(app);
      const bucket = storage.bucket(process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET);
      const [files] = await bucket.getFiles({ prefix: `buckets/${bucketId}/` });
      photoCount = files.length;
    } catch (err) {
      console.error("Error counting photos:", err);
      // If we can't count, allow uploads (fail open)
      photoCount = 0;
    }

    const canUpload = photoCount < bucketData.photoLimit;

    return NextResponse.json({
      ...bucketData,
      photoCount,
      isExpired: false,
      canUpload,
    });
  } catch (error) {
    console.error("Error fetching bucket info:", error);
    return NextResponse.json(
      { error: "Failed to fetch bucket info" },
      { status: 500 }
    );
  }
}
