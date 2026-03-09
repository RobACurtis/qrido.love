import { collection, addDoc, getDocs, deleteDoc, doc, getDoc, query, orderBy } from "firebase/firestore";
import { db } from "./firebase";

export interface PhotoBucket {
  id?: string;
  name: string;
  tier: "free";
  photoLimit: number;
  expiryDate: string;
  createdAt: string;
  qrStyle: {
    styleId: string;
    colorName: string;
    colorHex: string;
    iconId: string | null;
  };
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
