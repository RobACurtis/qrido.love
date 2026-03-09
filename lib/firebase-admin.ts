import { initializeApp, getApps, cert, App } from "firebase-admin/app";
import { getFirestore, Firestore } from "firebase-admin/firestore";

let adminApp: App | null = null;
let adminDbInstance: Firestore | null = null;

function getAdminApp(): App {
  if (adminApp) {
    return adminApp;
  }

  if (getApps().length > 0) {
    adminApp = getApps()[0];
    return adminApp;
  }

  const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;

  if (!serviceAccount || serviceAccount.includes("...")) {
    // During build or when credentials aren't set, use a placeholder
    // This will fail at runtime if the API is actually called
    console.warn("Firebase Admin: No valid service account key found");
    adminApp = initializeApp({
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    });
    return adminApp;
  }

  try {
    const parsed = JSON.parse(serviceAccount);
    adminApp = initializeApp({
      credential: cert(parsed),
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    });
  } catch (error) {
    console.error("Firebase Admin: Failed to parse service account key", error);
    // Fall back to application default credentials
    adminApp = initializeApp({
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    });
  }

  return adminApp;
}

// Lazy getter for Firestore
export function getAdminDb(): Firestore {
  if (!adminDbInstance) {
    adminDbInstance = getFirestore(getAdminApp());
  }
  return adminDbInstance;
}

// Export for backwards compatibility - uses lazy initialization
export const adminDb = {
  collection: (...args: Parameters<Firestore["collection"]>) =>
    getAdminDb().collection(...args),
  doc: (...args: Parameters<Firestore["doc"]>) =>
    getAdminDb().doc(...args),
};
