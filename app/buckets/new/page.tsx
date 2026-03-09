"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { TierSelector } from "@/components/tier-selector";
import { useAuth } from "@/lib/auth-context";
import { createBucket } from "@/lib/bucket";
import { BucketTier, isPaidTier } from "@/lib/bucket-tiers";

type Step = "name" | "tier";

export default function NewBucketPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState<Step>("name");
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [selectedTier, setSelectedTier] = useState<BucketTier | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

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

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setStep("tier");
  };

  const handleSelectTier = async (tier: BucketTier) => {
    setSelectedTier(tier);
    setSubmitting(true);
    setError(null);

    try {
      if (isPaidTier(tier)) {
        // Redirect to Stripe checkout
        const response = await fetch("/api/bucket-checkout", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            tier,
            bucketName: name.trim(),
            userId: user.uid,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to create checkout session");
        }

        // Redirect to Stripe Checkout
        window.location.href = data.url;
      } else {
        // Free tier - create bucket immediately
        const bucketId = await createBucket(user.uid, { name: name.trim() });
        router.push(`/buckets/${bucketId}?created=true`);
      }
    } catch (err) {
      console.error("Error:", err);
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setSubmitting(false);
      setSelectedTier(null);
    }
  };

  const handleBack = () => {
    setStep("name");
    setError(null);
    setSelectedTier(null);
  };

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="py-8 md:py-12">
        <div className={`mx-auto px-4 sm:px-6 ${step === "tier" ? "max-w-3xl" : "max-w-2xl"}`}>
          <div className="mb-6">
            {step === "name" ? (
              <Button variant="ghost" size="sm" asChild>
                <Link href="/profile">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Profile
                </Link>
              </Button>
            ) : (
              <Button variant="ghost" size="sm" onClick={handleBack} disabled={submitting}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
            )}
          </div>

          <div className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-sm">
            {step === "name" ? (
              <>
                <h1 className="font-serif text-2xl md:text-3xl font-medium text-foreground mb-2">
                  Create Photo Bucket
                </h1>
                <p className="text-muted-foreground mb-8">
                  Guests will scan the QR code to upload photos directly to your bucket.
                </p>

                <form onSubmit={handleNameSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="bucket-name"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Bucket Name
                    </label>
                    <input
                      id="bucket-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Our Wedding Day"
                      required
                      maxLength={80}
                      className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>

                  <div className="flex items-center gap-3">
                    <Button type="submit" disabled={!name.trim()}>
                      Continue
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    <Button variant="ghost" asChild>
                      <Link href="/profile">Cancel</Link>
                    </Button>
                  </div>
                </form>
              </>
            ) : (
              <>
                <div className="text-center mb-8">
                  <h1 className="font-serif text-2xl md:text-3xl font-medium text-foreground mb-2">
                    Choose Your Plan
                  </h1>
                  <p className="text-muted-foreground">
                    Select the plan that fits your needs for &ldquo;{name}&rdquo;
                  </p>
                </div>

                {error && (
                  <div className="mb-6 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm text-center">
                    {error}
                  </div>
                )}

                <TierSelector
                  onSelectTier={handleSelectTier}
                  showFree={true}
                  loading={submitting}
                  selectedTier={selectedTier ?? undefined}
                />

                {submitting && (
                  <div className="mt-6 text-center text-muted-foreground text-sm flex items-center justify-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {selectedTier && isPaidTier(selectedTier)
                      ? "Redirecting to checkout..."
                      : "Creating bucket..."}
                  </div>
                )}

                <p className="text-center text-xs text-muted-foreground mt-6">
                  Secure payment powered by Stripe
                </p>
              </>
            )}
          </div>

          {/* Info card - only show on name step */}
          {step === "name" && (
            <div className="mt-6 bg-primary/5 rounded-xl border border-primary/20 p-4">
              <h3 className="text-sm font-medium text-foreground mb-1">
                Multiple plans available
              </h3>
              <p className="text-sm text-muted-foreground">
                Start free with 100 photos, or choose a paid plan for more storage and longer expiry.
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
