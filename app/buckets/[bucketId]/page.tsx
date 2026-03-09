"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Copy, Check, Download, X, ChevronLeft, ChevronRight, Images, Loader2, ArrowUpCircle } from "lucide-react";
import { ref, listAll, getDownloadURL, getBlob } from "firebase/storage";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { QRThumbnail } from "@/components/qr-thumbnail";
import { UpgradeModal } from "@/components/upgrade-modal";
import { downloadSavedQRCode } from "@/lib/download-qr";
import JSZip from "jszip";
import { useAuth } from "@/lib/auth-context";
import { storage } from "@/lib/firebase";
import { getBucket, PhotoBucket } from "@/lib/bucket";

interface Photo {
  name: string;
  url: string;
}

export default function BucketDetailPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const bucketId = params.bucketId as string;
  const justCreated = searchParams.get("created") === "true";
  const justUpgraded = searchParams.get("upgraded") === "true";

  const [bucket, setBucket] = useState<PhotoBucket | null>(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [loadingBucket, setLoadingBucket] = useState(true);
  const [copied, setCopied] = useState(false);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loadingPhotos, setLoadingPhotos] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [downloadingAll, setDownloadingAll] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState<{ current: number; total: number } | null>(null);
  const [downloadingPhoto, setDownloadingPhoto] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (!user || !bucketId) return;

    async function fetchBucket() {
      try {
        const data = await getBucket(user!.uid, bucketId);
        setBucket(data);
      } catch (err) {
        console.error("Error fetching bucket:", err);
      } finally {
        setLoadingBucket(false);
      }
    }

    fetchBucket();
  }, [user, bucketId]);

  useEffect(() => {
    if (!bucketId) return;

    async function fetchPhotos() {
      try {
        const listRef = ref(storage, `buckets/${bucketId}`);
        const result = await listAll(listRef);
        const urls = await Promise.all(
          result.items.map(async (item) => ({
            name: item.name,
            url: await getDownloadURL(item),
          }))
        );
        setPhotos(urls);
      } catch (err) {
        console.error("Error fetching photos:", err);
      } finally {
        setLoadingPhotos(false);
      }
    }

    fetchPhotos();
  }, [bucketId]);

  // Lightbox keyboard navigation
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "ArrowRight") setLightboxIndex((i) => Math.min((i ?? 0) + 1, photos.length - 1));
      if (e.key === "ArrowLeft") setLightboxIndex((i) => Math.max((i ?? 0) - 1, 0));
      if (e.key === "Escape") setLightboxIndex(null);
    },
    [lightboxIndex, photos.length]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const downloadAll = async () => {
    if (!photos.length || downloadingAll) return;
    setDownloadingAll(true);
    setDownloadProgress({ current: 0, total: photos.length });
    try {
      const zip = new JSZip();
      let completed = 0;
      await Promise.all(
        photos.map(async (photo) => {
          const photoRef = ref(storage, `buckets/${bucketId}/${photo.name}`);
          const blob = await getBlob(photoRef);
          zip.file(photo.name, blob);
          completed += 1;
          setDownloadProgress({ current: completed, total: photos.length });
        })
      );
      const zipBlob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${bucket?.name ?? "photos"}.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      console.error("Error creating zip:", err);
    }
    setDownloadingAll(false);
    setDownloadProgress(null);
  };

  const downloadPhoto = async (photo: Photo) => {
    if (downloadingPhoto) return;
    setDownloadingPhoto(photo.name);
    try {
      const photoRef = ref(storage, `buckets/${bucketId}/${photo.name}`);
      const blob = await getBlob(photoRef);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = photo.name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      console.error("Error downloading photo:", err);
    }
    setDownloadingPhoto(null);
  };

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

  const uploadUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/upload/${bucketId}`
      : `/upload/${bucketId}`;

  const virtualQR = bucket
    ? {
        name: bucket.name,
        qrType: "url" as const,
        inputData: { type: "url" as const, url: uploadUrl },
        styleId: bucket.qrStyle.styleId,
        colorName: bucket.qrStyle.colorName,
        colorHex: bucket.qrStyle.colorHex,
        iconId: bucket.qrStyle.iconId,
        createdAt: bucket.createdAt,
      }
    : null;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(uploadUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadQR = () => {
    if (!virtualQR) return;
    downloadSavedQRCode(
      virtualQR.inputData,
      virtualQR.colorHex,
      virtualQR.styleId,
      virtualQR.iconId,
      virtualQR.name
    );
  };

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  const lightboxPhoto = lightboxIndex !== null ? photos[lightboxIndex] : null;

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="py-8 md:py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="mb-6">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/profile">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Profile
              </Link>
            </Button>
          </div>

          {/* Success banners */}
          {justCreated && (
            <div className="mb-6 bg-green-50 border border-green-200 text-green-800 rounded-xl px-5 py-4 text-sm">
              Your photo bucket was created! Share the QR code or link below with your guests.
            </div>
          )}
          {justUpgraded && (
            <div className="mb-6 bg-green-50 border border-green-200 text-green-800 rounded-xl px-5 py-4 text-sm">
              Your bucket has been upgraded! Enjoy more photos and extended storage.
            </div>
          )}

          {loadingBucket ? (
            <div className="bg-card rounded-xl border border-border p-8 shadow-sm flex items-center justify-center">
              <div className="text-muted-foreground">Loading bucket...</div>
            </div>
          ) : !bucket ? (
            <div className="bg-card rounded-xl border border-border p-8 shadow-sm text-center">
              <p className="text-muted-foreground">Bucket not found.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Main card */}
              <div className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-sm">
                <h1 className="font-serif text-2xl md:text-3xl font-medium text-foreground mb-1">
                  {bucket.name}
                </h1>
                <p className="text-sm text-muted-foreground mb-8">
                  Expires {formatDate(bucket.expiryDate)} · Up to {bucket.photoLimit} photos
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-8">
                  <div className="flex-shrink-0">
                    {virtualQR && (
                      <QRThumbnail
                        inputData={virtualQR.inputData}
                        colorHex={virtualQR.colorHex}
                        styleId={virtualQR.styleId}
                        iconId={virtualQR.iconId}
                        size={200}
                      />
                    )}
                  </div>

                  <div className="flex-1 w-full space-y-4">
                    <div>
                      <p className="text-sm font-medium text-foreground mb-2">Upload link</p>
                      <div className="flex items-center gap-2">
                        <code className="flex-1 text-xs bg-muted rounded-lg px-3 py-2 text-muted-foreground truncate">
                          {uploadUrl}
                        </code>
                        <Button variant="outline" size="icon-sm" onClick={handleCopy} title="Copy link">
                          {copied ? (
                            <Check className="w-4 h-4 text-green-600" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </div>

                    <Button onClick={handleDownloadQR} className="w-full sm:w-auto">
                      <Download className="mr-2 h-4 w-4" />
                      Download QR Code
                    </Button>
                  </div>
                </div>

                <hr className="my-6 border-border" />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm flex-1">
                    <div>
                      <dt className="text-muted-foreground">Plan</dt>
                      <dd className="font-medium capitalize">{bucket.tier}</dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Photo limit</dt>
                      <dd className="font-medium">{bucket.photoLimit}</dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Created</dt>
                      <dd className="font-medium">{formatDate(bucket.createdAt)}</dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Expires</dt>
                      <dd className="font-medium">{formatDate(bucket.expiryDate)}</dd>
                    </div>
                  </dl>

                  {bucket.tier === "free" && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowUpgradeModal(true)}
                      className="shrink-0"
                    >
                      <ArrowUpCircle className="mr-2 h-4 w-4" />
                      Upgrade
                    </Button>
                  )}
                </div>
              </div>

              {/* Photo Gallery */}
              <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-serif text-lg font-medium text-foreground flex items-center gap-2">
                    <Images className="w-5 h-5 text-muted-foreground" />
                    Photos
                    {!loadingPhotos && (
                      <span className="text-sm font-sans font-normal text-muted-foreground">
                        ({photos.length})
                      </span>
                    )}
                  </h2>
                  {!loadingPhotos && photos.length > 0 && (
                    <div className="flex flex-col items-end gap-1.5">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={downloadAll}
                        disabled={downloadingAll}
                      >
                        {downloadingAll ? (
                          <><Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            {downloadProgress
                              ? `${downloadProgress.current} / ${downloadProgress.total}`
                              : "Downloading…"}
                          </>
                        ) : (
                          <><Download className="mr-2 h-4 w-4" />Download All</>
                        )}
                      </Button>
                      {downloadProgress && (
                        <div className="w-full bg-muted rounded-full h-1 overflow-hidden">
                          <div
                            className="bg-primary h-1 rounded-full transition-all duration-200"
                            style={{ width: `${(downloadProgress.current / downloadProgress.total) * 100}%` }}
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {loadingPhotos ? (
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <div key={i} className="aspect-square rounded-lg bg-muted animate-pulse" />
                    ))}
                  </div>
                ) : photos.length === 0 ? (
                  <div className="text-center py-12">
                    <Images className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
                    <p className="text-muted-foreground text-sm">
                      No photos yet. Share the QR code with your guests!
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                    {photos.map((photo, index) => (
                      <button
                        key={photo.name}
                        onClick={() => setLightboxIndex(index)}
                        className="aspect-square rounded-lg overflow-hidden bg-muted hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
                      >
                        <img
                          src={photo.url}
                          alt=""
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

            </div>
          )}
        </div>
      </section>

      <Footer />

      {/* Lightbox */}
      {lightboxPhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Close */}
          <button
            className="absolute top-4 right-4 text-white/80 hover:text-white cursor-pointer"
            onClick={() => setLightboxIndex(null)}
          >
            <X className="w-7 h-7" />
          </button>

          {/* Download */}
          <button
            className="absolute top-4 right-14 text-white/80 hover:text-white disabled:opacity-40 cursor-pointer"
            onClick={(e) => { e.stopPropagation(); downloadPhoto(lightboxPhoto); }}
            title="Download photo"
            disabled={!!downloadingPhoto}
          >
            {downloadingPhoto === lightboxPhoto.name ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              <Download className="w-6 h-6" />
            )}
          </button>

          {/* Prev */}
          {lightboxIndex > 0 && (
            <button
              className="absolute left-3 text-white/80 hover:text-white cursor-pointer"
              onClick={(e) => { e.stopPropagation(); setLightboxIndex(lightboxIndex - 1); }}
            >
              <ChevronLeft className="w-9 h-9" />
            </button>
          )}

          {/* Image */}
          <img
            src={lightboxPhoto.url}
            alt=""
            className="max-h-[90vh] max-w-[90vw] rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          {/* Next */}
          {lightboxIndex < photos.length - 1 && (
            <button
              className="absolute right-3 text-white/80 hover:text-white cursor-pointer"
              onClick={(e) => { e.stopPropagation(); setLightboxIndex(lightboxIndex + 1); }}
            >
              <ChevronRight className="w-9 h-9" />
            </button>
          )}

          {/* Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-sm">
            {lightboxIndex + 1} / {photos.length}
          </div>
        </div>
      )}

      {/* Upgrade Modal */}
      {bucket && user && (
        <UpgradeModal
          bucket={bucket}
          userId={user.uid}
          isOpen={showUpgradeModal}
          onClose={() => setShowUpgradeModal(false)}
        />
      )}
    </main>
  );
}
