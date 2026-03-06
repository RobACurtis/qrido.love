"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import { createBucket } from "@/lib/bucket";

export default function NewBucketPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setSubmitting(true);
    setError(null);

    try {
      const bucketId = await createBucket(user.uid, { name: name.trim() });
      router.push(`/buckets/${bucketId}?created=true`);
    } catch (err) {
      console.error("Error creating bucket:", err);
      setError("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="py-8 md:py-12">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="mb-6">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/profile">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Profile
              </Link>
            </Button>
          </div>

          <div className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-sm">
            <h1 className="font-serif text-2xl md:text-3xl font-medium text-foreground mb-2">
              Create Photo Bucket
            </h1>
            <p className="text-muted-foreground mb-8">
              Guests will scan the QR code to upload photos directly to your bucket.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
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

              {error && (
                <p className="text-sm text-destructive">{error}</p>
              )}

              <div className="flex items-center gap-3">
                <Button type="submit" disabled={submitting || !name.trim()}>
                  {submitting ? "Creating..." : "Create Bucket"}
                </Button>
                <Button variant="ghost" asChild>
                  <Link href="/profile">Cancel</Link>
                </Button>
              </div>
            </form>
          </div>

          {/* Info card */}
          <div className="mt-6 bg-primary/5 rounded-xl border border-primary/20 p-4">
            <h3 className="text-sm font-medium text-foreground mb-1">Free tier includes</h3>
            <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
              <li>Up to 100 photos</li>
              <li>Active for 90 days</li>
              <li>Downloadable QR code</li>
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
