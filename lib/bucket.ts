import { collection, addDoc, getDocs, deleteDoc, doc, getDoc, updateDoc, query, orderBy } from "firebase/firestore";
import { ref, listAll } from "firebase/storage";
import { db, storage } from "./firebase";
import { BucketTier, getTierConfig } from "./bucket-tiers";

export interface PhotoBucket {
  id?: string;
  name: string;
  tier: BucketTier;
  photoLimit: number;
  expiryDate: string;
  createdAt: string;
  qrStyle: {
    styleId: string;
    colorName: string;
    colorHex: string;
    iconId: string | null;
  };
  // Payment fields (optional for free tier)
  stripeSessionId?: string;
  paymentStatus?: "pending" | "completed";
  paidAt?: string;
}

export async function createBucket(userId: string, { name }: { name: string }): Promise<string> {
  const createdAt = new Date().toISOString();
  const expiryDate = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString();

  const docRef = await addDoc(collection(db, "users", userId, "buckets"), {
    name,
    tier: "free",
    photoLimit: 100,
    expiryDate,
    createdAt,
    qrStyle: {
      styleId: "classic",
      colorName: "Gold",
      colorHex: "#C9A84C",
      iconId: null,
    },
  });

  return docRef.id;
}

export async function getBuckets(userId: string): Promise<PhotoBucket[]> {
  const q = query(
    collection(db, "users", userId, "buckets"),
    orderBy("createdAt", "desc")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as PhotoBucket[];
}

export async function getBucket(userId: string, bucketId: string): Promise<PhotoBucket | null> {
  const docRef = doc(db, "users", userId, "buckets", bucketId);
  const docSnap = await getDoc(docRef);
  if (!docSnap.exists()) return null;
  return { id: docSnap.id, ...docSnap.data() } as PhotoBucket;
}

export async function deleteBucket(userId: string, bucketId: string): Promise<void> {
  await deleteDoc(doc(db, "users", userId, "buckets", bucketId));
}

export async function createPaidBucket(
  userId: string,
  name: string,
  tier: BucketTier,
  stripeSessionId: string
): Promise<string> {
  const tierConfig = getTierConfig(tier);
  const createdAt = new Date().toISOString();
  const expiryDate = new Date(Date.now() + tierConfig.expiryDays * 24 * 60 * 60 * 1000).toISOString();

  const docRef = await addDoc(collection(db, "users", userId, "buckets"), {
    name,
    tier,
    photoLimit: tierConfig.photoLimit,
    expiryDate,
    createdAt,
    qrStyle: {
      styleId: "classic",
      colorName: "Gold",
      colorHex: "#C9A84C",
      iconId: null,
    },
    stripeSessionId,
    paymentStatus: "completed",
    paidAt: createdAt,
  });

  return docRef.id;
}

export async function updateBucketTier(
  userId: string,
  bucketId: string,
  tier: BucketTier,
  stripeSessionId: string
): Promise<void> {
  const tierConfig = getTierConfig(tier);
  const paidAt = new Date().toISOString();
  const expiryDate = new Date(Date.now() + tierConfig.expiryDays * 24 * 60 * 60 * 1000).toISOString();

  const docRef = doc(db, "users", userId, "buckets", bucketId);
  await updateDoc(docRef, {
    tier,
    photoLimit: tierConfig.photoLimit,
    expiryDate,
    stripeSessionId,
    paymentStatus: "completed",
    paidAt,
  });
}

export async function getPhotoCount(bucketId: string): Promise<number> {
  const listRef = ref(storage, `buckets/${bucketId}`);
  const result = await listAll(listRef);
  return result.items.length;
}

export async function createPendingBucket(
  userId: string,
  name: string,
  tier: BucketTier,
  stripeSessionId: string
): Promise<string> {
  const tierConfig = getTierConfig(tier);
  const createdAt = new Date().toISOString();
  const expiryDate = new Date(Date.now() + tierConfig.expiryDays * 24 * 60 * 60 * 1000).toISOString();

  const docRef = await addDoc(collection(db, "users", userId, "buckets"), {
    name,
    tier,
    photoLimit: tierConfig.photoLimit,
    expiryDate,
    createdAt,
    qrStyle: {
      styleId: "classic",
      colorName: "Gold",
      colorHex: "#C9A84C",
      iconId: null,
    },
    stripeSessionId,
    paymentStatus: "pending",
  });

  return docRef.id;
}

export async function markBucketPaid(
  userId: string,
  bucketId: string,
  stripeSessionId: string
): Promise<void> {
  const docRef = doc(db, "users", userId, "buckets", bucketId);
  await updateDoc(docRef, {
    paymentStatus: "completed",
    paidAt: new Date().toISOString(),
  });
}

export async function getBucketBySessionId(
  userId: string,
  sessionId: string
): Promise<PhotoBucket | null> {
  const q = query(collection(db, "users", userId, "buckets"));
  const snapshot = await getDocs(q);
  for (const docSnap of snapshot.docs) {
    const data = docSnap.data();
    if (data.stripeSessionId === sessionId) {
      return { id: docSnap.id, ...data } as PhotoBucket;
    }
  }
  return null;
}
