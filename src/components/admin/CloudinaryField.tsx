"use client";

import { useState, useRef } from "react";
import { Upload, Loader2, Film, X } from "lucide-react";

export default function CloudinaryField({
  label,
  value,
  onChange,
  accept = "image/*",
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  accept?: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [err, setErr] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const isVideo = accept.includes("video") || value.endsWith(".mp4");

  async function deleteRemoteIfCloudinary(urlToDelete: string) {
    if (!urlToDelete || !urlToDelete.includes("res.cloudinary.com")) return;
    try {
      await fetch("/api/upload", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: urlToDelete }),
      });
    } catch {
      // Ignore cleanup network errors
    }
  }

  async function uploadFile(file: File) {
    if (accept.startsWith("image/") && !file.type.startsWith("image/")) {
      setErr("Please drop an image file (JPG, PNG, WebP, etc.).");
      return;
    }
    if (accept.startsWith("video/") && !file.type.startsWith("video/")) {
      setErr("Please drop a video file (MP4, WebM, MOV, etc.).");
      return;
    }

    const previousUrl = value;
    setUploading(true);
    setErr("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      onChange(data.url);
      if (previousUrl && previousUrl !== data.url) {
        await deleteRemoteIfCloudinary(previousUrl);
      }
    } catch (error) {
      setErr(error instanceof Error ? error.message : "Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  async function handleClear(e: React.MouseEvent) {
    e.stopPropagation();
    const urlToDelete = value;
    setDeleting(true);
    setErr("");
    try {
      await deleteRemoteIfCloudinary(urlToDelete);
      onChange("");
    } finally {
      setDeleting(false);
    }
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (!uploading) setIsDragging(true);
  }

  function handleDragLeave(e: React.DragEvent) {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (uploading) return;
    const file = e.dataTransfer.files?.[0];
    if (file) uploadFile(file);
  }

  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-mono uppercase tracking-[0.08em] text-ink-muted">
        {label}
      </label>

      {/* Drag & Drop Zone */}
      <div
        onDragEnter={handleDragOver}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !uploading && inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if ((e.key === "Enter" || e.key === " ") && !uploading) {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        className={`relative rounded-xl border-2 border-dashed p-4 transition-all cursor-pointer flex items-center gap-4 ${
          isDragging
            ? "border-cobalt bg-cobalt/5 ring-2 ring-cobalt/20"
            : "border-stone-border bg-cream-light hover:border-teal-deep/60 hover:bg-cream/60"
        } ${uploading ? "opacity-70 pointer-events-none" : ""}`}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Preview Thumbnail or Upload Icon */}
        {value && !isVideo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={value}
            alt={label}
            className="w-16 h-14 object-cover rounded-lg border border-stone-border bg-stone-warm shrink-0"
          />
        ) : (
          <div className="w-12 h-12 rounded-lg bg-teal-deep/10 text-teal-deep flex items-center justify-center shrink-0">
            {uploading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : isVideo ? (
              <Film className="w-5 h-5" />
            ) : (
              <Upload className="w-5 h-5" />
            )}
          </div>
        )}

        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-ink">
            {uploading
              ? "Uploading to Cloudinary..."
              : isDragging
                ? `Drop ${isVideo ? "video" : "image"} here`
                : `Drag & drop ${isVideo ? "video" : "image"} here, or click to browse`}
          </p>
          <p className="text-xs text-ink-muted truncate mt-0.5">
            {value
              ? value
              : isVideo
                ? "MP4, WebM, MOV — uploaded automatically to Cloudinary"
                : "JPG, PNG, WebP — uploaded automatically to Cloudinary"}
          </p>
        </div>

        {value && !uploading && (
          <button
            type="button"
            onClick={handleClear}
            disabled={deleting}
            title="Delete media from Cloudinary"
            className="p-1.5 rounded-lg text-ink-muted hover:text-red-600 hover:bg-red-50 transition-colors shrink-0 disabled:opacity-50"
          >
            {deleting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <X className="w-4 h-4" />
            )}
          </button>
        )}
      </div>

      {/* Direct URL Input Fallback */}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Or paste an image/video URL directly..."
        className="w-full rounded-xl border border-stone-border bg-white px-3.5 py-2 text-xs text-ink-muted focus:text-ink focus:outline-none focus:border-cobalt"
      />

      {err && <p className="text-xs text-red-600">{err}</p>}
    </div>
  );
}
