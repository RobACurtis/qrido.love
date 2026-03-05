"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Trash2, Pencil, Download } from "lucide-react";
import { doc, getDoc } from "firebase/firestore";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { QRGenerator } from "@/components/qr-generator";
import { QRThumbnail } from "@/components/qr-thumbnail";
import { downloadSavedQRCode } from "@/lib/download-qr";
import { useAuth } from "@/lib/auth-context";
import { db } from "@/lib/firebase";
import { getSavedQRCodes, deleteQRCode, SavedQRCode } from "@/lib/saved-qr";

interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  weddingDate: string | null;
  createdAt: string;
}

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [savedQRCodes, setSavedQRCodes] = useState<SavedQRCode[]>([]);
  const [loadingQRCodes, setLoadingQRCodes] = useState(true);
  const [qrToLoad, setQrToLoad] = useState<SavedQRCode | null>(null);
  const generatorRef = useRef<HTMLDivElement>(null);

  const fetchSavedQRCodes = useCallback(async () => {
    if (!user) return;
    try {
      const qrCodes = await getSavedQRCodes(user.uid);
      setSavedQRCodes(qrCodes);
    } catch (err) {
      console.error("Error fetching saved QR codes:", err);
    } finally {
      setLoadingQRCodes(false);
    }
  }, [user]);

  const handleDeleteQRCode = async (qrCodeId: string) => {
    if (!user) return;
    try {
      await deleteQRCode(user.uid, qrCodeId);
      setSavedQRCodes((prev) => prev.filter((qr) => qr.id !== qrCodeId));
    } catch (err) {
      console.error("Error deleting QR code:", err);
    }
  };

  const handleLoadQRCode = (qr: SavedQRCode) => {
    setQrToLoad(qr);
    // Scroll to generator after a brief delay
    setTimeout(() => {
      generatorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  useEffect(() => {
    async function fetchProfile() {
      if (!user) return;

      try {
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setProfile(docSnap.data() as UserProfile);
        } else {
          // Fallback to auth display name if no Firestore doc
          const [firstName = "", lastName = ""] = (user.displayName || "").split(" ");
          setProfile({
            firstName,
            lastName,
            email: user.email || "",
            weddingDate: null,
            createdAt: user.metadata.creationTime || "",
          });
        }
      } catch (err) {
        console.error("Error fetching profile:", err);
      } finally {
        setLoadingProfile(false);
      }
    }

    if (user) {
      fetchProfile();
      fetchSavedQRCodes();
    }
  }, [user, fetchSavedQRCodes]);

  if (loading || !user) {
    return (
      <main className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center py-20">
          <div className="text-muted-foreground">Loading...</div>
        </div>
        <Footer />
      </main>
    );
  }

  const formatWeddingDate = (dateString: string | null) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Back Link */}
          <div className="mb-6">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </Button>
          </div>

          {/* Profile Header */}
          <div className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-sm mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {/* Avatar */}
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="w-8 h-8 text-primary" />
              </div>

              {/* User Info */}
              <div className="flex-1">
                {loadingProfile ? (
                  <div className="h-8 w-48 bg-muted animate-pulse rounded" />
                ) : (
                  <>
                    <h1 className="font-serif text-2xl md:text-3xl font-medium text-foreground">
                      {profile?.firstName} {profile?.lastName}
                    </h1>
                    <p className="text-muted-foreground">{profile?.email}</p>
                  </>
                )}
              </div>

              {/* Wedding Date Badge */}
              {!loadingProfile && profile?.weddingDate && (
                <div className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-lg">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm font-medium">
                    {formatWeddingDate(profile.weddingDate)}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Saved QR Codes Section */}
          {!loadingQRCodes && savedQRCodes.length > 0 && (
            <div className="mb-10">
              <h2 className="font-serif text-xl md:text-2xl font-medium text-foreground mb-6">
                Your Saved QR Codes
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {savedQRCodes.map((qr) => (
                  <div
                    key={qr.id}
                    className="bg-card rounded-xl border border-border p-4 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex-shrink-0">
                          <QRThumbnail
                            inputData={qr.inputData}
                            colorHex={qr.colorHex}
                            styleId={qr.styleId}
                            iconId={qr.iconId}
                            size={48}
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-foreground truncate">{qr.name}</p>
                          <p className="text-xs text-muted-foreground capitalize">
                            {qr.qrType} · {qr.colorName}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-1 flex-shrink-0">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => downloadSavedQRCode(
                            qr.inputData,
                            qr.colorHex,
                            qr.styleId,
                            qr.iconId,
                            qr.name
                          )}
                          className="text-muted-foreground hover:text-primary"
                          title="Download QR Code"
                        >
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => handleLoadQRCode(qr)}
                          className="text-muted-foreground hover:text-primary"
                          title="Edit QR Code"
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => qr.id && handleDeleteQRCode(qr.id)}
                          className="text-muted-foreground hover:text-destructive"
                          title="Delete QR Code"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-3">
                      Saved {new Date(qr.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* QR Generator Section */}
          <div ref={generatorRef}>
            <h2 className="font-serif text-xl md:text-2xl font-medium text-foreground mb-6">
              {qrToLoad ? "Edit QR Code" : "Create Your QR Code"}
            </h2>
            <QRGenerator
              onSave={fetchSavedQRCodes}
              savedQRToLoad={qrToLoad}
              onLoadComplete={() => setQrToLoad(null)}
            />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
