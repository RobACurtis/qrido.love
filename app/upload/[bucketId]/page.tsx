"use client";

import { useCallback, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { ref, uploadBytesResumable } from "firebase/storage";
import { ImagePlus, CheckCircle2, XCircle, Loader2, RotateCcw } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { storage } from "@/lib/firebase";

const MAX_SIZE_MB = 20;
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];

type UploadStatus = "pending" | "uploading" | "done" | "error";

interface FileEntry {
  id: string;
  file: File;
  preview: string;
  progress: number;
  status: UploadStatus;
  error?: string;
}

export default function UploadPage() {
  const params = useParams();
  const bucketId = params.bucketId as string;

  const [entries, setEntries] = useState<FileEntry[]>([]);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [allDone, setAllDone] = useState(false);
  const updateEntryRef = useRef<(id: string, updates: Partial<FileEntry>) => void>(() => {});

  const addFiles = useCallback((files: FileList | File[]) => {
    const newEntries: FileEntry[] = [];
    Array.from(files).forEach((file) => {
      if (!ACCEPTED_TYPES.includes(file.type)) return;
      if (file.size > MAX_SIZE_BYTES) return;
      newEntries.push({
        id: `${Date.now()}-${Math.random()}`,
        file,
        preview: URL.createObjectURL(file),
        progress: 0,
        status: "pending",
      });
    });
    setEntries((prev) => [...prev, ...newEntries]);
    setAllDone(false);
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) addFiles(e.target.files);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files) addFiles(e.dataTransfer.files);
  };

  const removeEntry = (id: string) => {
    setEntries((prev) => {
      const entry = prev.find((e) => e.id === id);
      if (entry) URL.revokeObjectURL(entry.preview);
      return prev.filter((e) => e.id !== id);
    });
  };

  const updateEntry = useCallback((id: string, updates: Partial<FileEntry>) => {
    setEntries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, ...updates } : e))
    );
  }, []);

  updateEntryRef.current = updateEntry;

  const uploadOne = useCallback((entry: FileEntry): Promise<void> =>
    new Promise((resolve) => {
      const filename = `${entry.id}-${entry.file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
      const storageRef = ref(storage, `buckets/${bucketId}/${filename}`);
      const task = uploadBytesResumable(storageRef, entry.file);

      updateEntryRef.current(entry.id, { status: "uploading", error: undefined, progress: 0 });

      task.on(
        "state_changed",
        (snapshot) => {
          const progress = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
          updateEntryRef.current(entry.id, { progress });
        },
        () => {
          updateEntryRef.current(entry.id, { status: "error", error: "Upload failed" });
          resolve();
        },
        () => {
          updateEntryRef.current(entry.id, { status: "done", progress: 100 });
          resolve();
        }
      );
    }), [bucketId]);

  const uploadAll = async () => {
    const pending = entries.filter((e) => e.status === "pending");
    if (!pending.length) return;

    setUploading(true);

    // Upload 3 at a time to avoid hitting concurrency limits
    const CONCURRENCY = 3;
    for (let i = 0; i < pending.length; i += CONCURRENCY) {
      await Promise.all(pending.slice(i, i + CONCURRENCY).map(uploadOne));
    }

    setUploading(false);
    setAllDone(true);
  };

  const retryEntry = async (entry: FileEntry) => {
    await uploadOne(entry);
  };

  const pendingCount = entries.filter((e) => e.status === "pending").length;
  const doneCount = entries.filter((e) => e.status === "done").length;

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="py-10 md:py-16">
        <div className="mx-auto max-w-xl px-4 sm:px-6">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="text-4xl mb-3">📸</div>
            <h1 className="font-serif text-2xl md:text-3xl font-medium text-foreground mb-2">
              Share Your Photos
            </h1>
            <p className="text-muted-foreground text-sm">
              Upload your wedding photos to share with the couple.
            </p>
          </div>

          {/* All done state */}
          {allDone && doneCount > 0 && (
            <div className="mb-6 bg-green-50 border border-green-200 rounded-xl px-5 py-4 text-center">
              <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <p className="text-green-800 font-medium">
                {doneCount} photo{doneCount !== 1 ? "s" : ""} uploaded successfully!
              </p>
              <p className="text-green-700 text-sm mt-1">Thank you for sharing your memories.</p>
              <Button
                variant="outline"
                size="sm"
                className="mt-3"
                onClick={() => {
                  setEntries([]);
                  setAllDone(false);
                }}
              >
                Upload more
              </Button>
            </div>
          )}

          {/* Drop zone */}
          {!allDone && (
            <div
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              className={`relative rounded-xl border-2 border-dashed transition-colors mb-4 ${
                dragging
                  ? "border-primary bg-primary/5"
                  : "border-border bg-card hover:border-primary/50 hover:bg-primary/5"
              }`}
            >
              <label className="flex flex-col items-center justify-center gap-3 py-10 px-6 cursor-pointer">
                <ImagePlus className="w-8 h-8 text-muted-foreground" />
                <div className="text-center">
                  <p className="font-medium text-foreground">
                    Tap to choose photos
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    or drag and drop here · JPG, PNG, WEBP · max {MAX_SIZE_MB}MB each
                  </p>
                </div>
                <input
                  type="file"
                  accept={ACCEPTED_TYPES.join(",")}
                  multiple
                  className="sr-only"
                  onChange={handleFileInput}
                />
              </label>
            </div>
          )}

          {/* File list */}
          {entries.length > 0 && (
            <div className="space-y-2 mb-6">
              {entries.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center gap-3 bg-card border border-border rounded-xl p-3"
                >
                  {/* Thumbnail */}
                  <img
                    src={entry.preview}
                    alt=""
                    className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                  />

                  {/* Info + progress */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {entry.file.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {(entry.file.size / 1024 / 1024).toFixed(1)} MB
                    </p>
                    {entry.status === "uploading" && (
                      <div className="mt-1.5 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all"
                          style={{ width: `${entry.progress}%` }}
                        />
                      </div>
                    )}
                    {entry.status === "error" && (
                      <p className="text-xs text-destructive mt-0.5">{entry.error}</p>
                    )}
                  </div>

                  {/* Status icon */}
                  <div className="flex-shrink-0">
                    {entry.status === "done" && (
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    )}
                    {entry.status === "error" && (
                      <button
                        onClick={() => retryEntry(entry)}
                        className="text-destructive hover:text-primary transition-colors"
                        title="Retry upload"
                      >
                        <RotateCcw className="w-5 h-5" />
                      </button>
                    )}
                    {entry.status === "uploading" && (
                      <Loader2 className="w-5 h-5 text-primary animate-spin" />
                    )}
                    {entry.status === "pending" && !uploading && (
                      <button
                        onClick={() => removeEntry(entry.id)}
                        className="text-muted-foreground hover:text-destructive transition-colors"
                        aria-label="Remove"
                      >
                        <XCircle className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Upload button */}
          {pendingCount > 0 && !allDone && (
            <Button
              onClick={uploadAll}
              disabled={uploading}
              className="w-full"
              size="lg"
            >
              {uploading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Uploading…
                </>
              ) : (
                <>Upload {pendingCount} photo{pendingCount !== 1 ? "s" : ""}</>
              )}
            </Button>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
