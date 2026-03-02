import { collection, addDoc, getDocs, deleteDoc, doc, query, orderBy } from "firebase/firestore";
import { db } from "./firebase";
import { QRInputData } from "@/components/qr-text-input";

export interface SavedQRCode {
  id?: string;
  name: string;
  qrType: string;
  inputData: QRInputData;
  styleId: string;
  colorName: string;
  colorHex: string;
  iconId: string | null;
  createdAt: string;
}

export async function saveQRCode(userId: string, qrCode: Omit<SavedQRCode, "id" | "createdAt">): Promise<string> {
  const docRef = await addDoc(collection(db, "users", userId, "qrcodes"), {
    ...qrCode,
    createdAt: new Date().toISOString(),
  });
  return docRef.id;
}

export async function getSavedQRCodes(userId: string): Promise<SavedQRCode[]> {
  const q = query(
    collection(db, "users", userId, "qrcodes"),
    orderBy("createdAt", "desc")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as SavedQRCode[];
}

export async function deleteQRCode(userId: string, qrCodeId: string): Promise<void> {
  await deleteDoc(doc(db, "users", userId, "qrcodes", qrCodeId));
}
