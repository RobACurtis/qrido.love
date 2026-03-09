"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";

interface BucketStatus {
  status: "pending" | "completed";
  bucketId?: string;
  bucket?: {
    id: string;
    name: string;
    tier: string;
    photoLimit: number;
  };
  message?: string;
}

function SuccessPageContent() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const bucketId = params.bucketId as string;
  const sessionId = searchParams.get("session_id");

  const [status, setStatus] = useState<BucketStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pollCount, setPollCount] = useState(0);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!sessionId || !user) return;

    const checkStatus = async () => {
      try {
        const response = await fetch(
          `/api/bucket-status?sessionId=${sessionId}&userId=${user.uid}`
        );
        const data: BucketStatus = await response.json();

        if (response.ok) {
          setStatus(data);

          if (data.status === "completed") {
            // Success! Redirect after a short delay
            setTimeout(() => {
              router.push(`/buckets/${bucketId}?upgraded=true`);
            }, 2000);
          } else if (data.status === "pending" && pollCount < 30) {
            // Keep polling (max 30 attempts = 1 minute)
            setTimeout(() => {
              setPollCount((c) => c + 1);
            }, 2000);
          }
        } else {
          setError(data.message || "Failed to check status");
        }
      } catch (err) {
        console.error("Error checking status:", err);
        setError("Failed to check payment status");
      }
    };

    checkStatus();
  }, [sessionId, user, pollCount, router, bucketId]);

  if (authLoading || !user) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!sessionId) {
    return (
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-md px-4 sm:px-6 text-center">
          <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
          <h1 className="font-serif text-2xl font-medium text-foreground mb-2">
            Invalid Request
          </h1>
          <p className="text-muted-foreground mb-6">
            No session ID found. Please try again.
          </p>
          <Button asChild>
            <Link href={`/buckets/${bucketId}`}>Back to Bucket</Link>
          </Button>
        </div>
      </section>
    );
  }

  const isCompleted = status?.status === "completed";
  const isPending = !status || status.status === "pending";
  const timedOut = pollCount >= 30 && isPending;

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-md px-4 sm:px-6 text-center">
        {error ? (
          <>
            <AlertCircle className="w-16 h-16 text-destructive mx-auto mb-4" />
            <h1 className="font-serif text-2xl font-medium text-foreground mb-2">
              Something went wrong
            </h1>
            <p className="text-muted-foreground mb-6">{error}</p>
            <Button asChild>
              <Link href={`/buckets/${bucketId}`}>Back to Bucket</Link>
            </Button>
          </>
        ) : timedOut ? (
          <>
            <AlertCircle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
            <h1 className="font-serif text-2xl font-medium text-foreground mb-2">
              Taking longer than expected
            </h1>
            <p className="text-muted-foreground mb-6">
              Your payment was received, but the upgrade is taking longer than expected.
              Please check back in a few minutes.
            </p>
            <Button asChild>
              <Link href={`/buckets/${bucketId}`}>Back to Bucket</Link>
            </Button>
          </>
        ) : isCompleted ? (
          <>
            <div className="w-20 h-20 mx-auto mb-6 bg-green-500/10 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="font-serif text-2xl md:text-3xl font-medium text-foreground mb-2">
              Upgrade Complete!
            </h1>
            <p className="text-muted-foreground mb-2">
              Your bucket has been upgraded to {status.bucket?.tier}.
            </p>
            <p className="text-sm text-muted-foreground mb-6">
              Now supports up to {status.bucket?.photoLimit} photos
            </p>
            <div className="flex items-center justify-center gap-2 text-primary text-sm">
              <Loader2 className="w-4 h-4 animate-spin" />
              Redirecting to your bucket...
            </div>
          </>
        ) : (
          <>
            <div className="w-20 h-20 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center">
              <Loader2 className="w-10 h-10 text-primary animate-spin" />
            </div>
            <h1 className="font-serif text-2xl md:text-3xl font-medium text-foreground mb-2">
              Processing Upgrade
            </h1>
            <p className="text-muted-foreground mb-6">
              Please wait while we confirm your payment and upgrade your bucket...
            </p>
          </>
        )}
      </div>
    </section>
  );
}

function LoadingFallback() {
  return (
    <div className="flex items-center justify-center py-20">
      <Loader2 className="w-8 h-8 text-primary animate-spin" />
    </div>
  );
}

export default function BucketUpgradeSuccessPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Suspense fallback={<LoadingFallback />}>
        <SuccessPageContent />
      </Suspense>
      <Footer />
    </main>
  );
}
