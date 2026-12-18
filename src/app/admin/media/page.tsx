"use client";

import React, { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { Upload, Copy, Check, Trash2, Cloud, HardDrive, RefreshCw, Search } from "lucide-react";

type MediaItem = {
  id: string;
  url: string;
  name: string;
  folder: string;
  provider: "cloudinary" | "local";
  deletable: boolean;
  bytes?: number;
};

export default function MediaLibraryPage() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [cloudinaryConfigured, setCloudinaryConfigured] = useState(false);
  const [cloudinaryError, setCloudinaryError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [activeFolder, setActiveFolder] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const loadMedia = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/media");
      const json = await res.json();
      if (json.success) {
        setItems(json.items || []);
        setCloudinaryConfigured(Boolean(json.cloudinaryConfigured));
        setCloudinaryError(json.cloudinaryError || null);
      } else {
        setMessage({ type: "error", text: json.error || "Failed to load media" });
      }
    } catch {
      setMessage({ type: "error", text: "Error loading media library" });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMedia();
  }, [loadMedia]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMessage(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const json = await res.json();
      if (json.success) {
        setMessage({
          type: "success",
          text: `Uploaded to ${json.provider === "cloudinary" ? "Cloudinary" : "Local Storage"}: ${json.url}`,
        });
        await loadMedia();
      } else {
        setMessage({ type: "error", text: json.error || "Upload failed" });
      }
    } catch {
      setMessage({ type: "error", text: "Upload request failed" });
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleCopy = async (item: MediaItem) => {
    try {
      await navigator.clipboard.writeText(item.url);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setMessage({ type: "error", text: "Could not copy URL to clipboard" });
    }
  };

  const handleDelete = async (item: MediaItem) => {
    if (!confirm(`Delete "${item.name}"? Any page still referencing this URL will show a broken image.`)) {
      return;
    }
    try {
      const res = await fetch("/api/admin/media", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, provider: item.provider }),
      });
      const json = await res.json();
      if (json.success) {
        setItems((prev) => prev.filter((i) => i.id !== item.id));
        setMessage({ type: "success", text: `Deleted ${item.name}` });
      } else {
        setMessage({ type: "error", text: json.error || "Failed to delete" });
      }
    } catch {
      setMessage({ type: "error", text: "Delete request failed" });
    }
  };

  const folders = ["All", ...Array.from(new Set(items.map((i) => i.folder)))];
  const filtered = items.filter((item) => {
    const matchFolder = activeFolder === "All" || item.folder === activeFolder;
    const matchSearch =
      !search.trim() ||
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.url.toLowerCase().includes(search.toLowerCase());
    return matchFolder && matchSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Media Library</h1>
          <p className="text-sm text-zinc-400 mt-1">
            Upload new images directly to Cloudinary and browse or copy URLs for any image on the website.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={loadMedia}
            className="px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 text-xs font-semibold flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
          <label className="px-4 py-2.5 rounded-xl bg-[#CD1D1D] hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-lg shadow-red-950/40">
            <Upload className="w-4 h-4" />
            <span>{uploading ? "Uploading..." : "Upload Image"}</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              disabled={uploading}
              onChange={handleUpload}
            />
          </label>
        </div>
      </div>

      {/* Storage provider status */}
      <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5">
          {cloudinaryConfigured ? (
            <>
              <Cloud className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-300 font-semibold">Cloudinary Connected</span>
              <span className="text-zinc-400">
                — New uploads are stored in Cloudinary (`dr_omar_portfolio/uploads`).
              </span>
            </>
          ) : (
            <>
              <HardDrive className="w-4 h-4 text-amber-400" />
              <span className="text-amber-300 font-semibold">Local Storage Mode</span>
              <span className="text-zinc-400">
                — Configure Cloudinary env vars for persistent production uploads.
              </span>
            </>
          )}
        </div>
        <span className="text-zinc-500 font-mono">{items.length} assets indexed</span>
      </div>

      {cloudinaryError && (
        <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-800/60 text-amber-300 text-xs">
          {cloudinaryError}
        </div>
      )}

      {message && (
        <div
          className={`p-3.5 rounded-xl text-xs font-medium border ${
            message.type === "success"
              ? "bg-emerald-950/40 border-emerald-800/60 text-emerald-300"
              : "bg-red-950/40 border-red-800/60 text-red-300"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {folders.map((folder) => (
            <button
              key={folder}
              type="button"
              onClick={() => setActiveFolder(folder)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeFolder === folder
                  ? "bg-[#CD1D1D] text-white"
                  : "bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
              }`}
            >
              {folder}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search filename..."
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-[#CD1D1D]"
          />
        </div>
      </div>

      {/* Asset Grid */}
      {loading ? (
        <div className="py-16 text-center text-sm text-zinc-500">Loading media library...</div>
      ) : filtered.length === 0 ? (
        <div className="py-16 text-center text-sm text-zinc-500">No images match your filter.</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="group bg-zinc-900/60 border border-zinc-800/80 rounded-xl overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/10] bg-zinc-950 overflow-hidden">
                <Image
                  src={item.url}
                  alt={item.name}
                  fill
                  unoptimized
                  className="object-cover"
                />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/75 text-[10px] font-mono text-zinc-200">
                  {item.provider === "cloudinary" ? "Cloud" : item.folder}
                </span>
              </div>

              <div className="p-3 flex flex-col gap-2 flex-1 justify-between">
                <div className="truncate text-xs font-medium text-zinc-200" title={item.url}>
                  {item.name}
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleCopy(item)}
                    className="flex-1 py-1.5 px-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[11px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        Copy URL
                      </>
                    )}
                  </button>
                  {item.deletable && (
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      className="p-1.5 rounded-lg bg-zinc-800 hover:bg-red-950 text-zinc-400 hover:text-red-400 cursor-pointer"
                      title="Delete asset"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
