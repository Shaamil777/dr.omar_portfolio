"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Upload, FolderOpen, X, Loader2, Check, Search, ImageIcon } from "lucide-react";

type MediaItem = {
  id: string;
  url: string;
  name: string;
  folder: string;
  provider: "cloudinary" | "local";
};

interface ImageUploadFieldProps {
  label?: string;
  hint?: string;
  value: string;
  onChange: (url: string) => void;
  placeholder?: string;
  /** Use "contain" for logos so they don't get cropped in the preview */
  previewFit?: "cover" | "contain";
}

export default function ImageUploadField({
  label,
  hint,
  value,
  onChange,
  placeholder = "Upload an image or pick from library...",
  previewFit = "cover",
}: ImageUploadFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [mediaLoading, setMediaLoading] = useState(false);
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [search, setSearch] = useState("");
  const [activeFolder, setActiveFolder] = useState("All");

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const json = await res.json();
      if (json.success && json.url) {
        onChange(json.url);
      } else {
        setError(json.error || "Upload failed");
      }
    } catch {
      setError("Network error during upload");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const openPicker = async () => {
    setPickerOpen(true);
    setMediaLoading(true);
    try {
      const res = await fetch("/api/admin/media");
      const json = await res.json();
      if (json.success) {
        setMediaItems(json.items || []);
      }
    } catch {
      // ignore
    } finally {
      setMediaLoading(false);
    }
  };

  const folders = ["All", ...Array.from(new Set(mediaItems.map((i) => i.folder)))];
  const filtered = mediaItems.filter((item) => {
    const matchFolder = activeFolder === "All" || item.folder === activeFolder;
    const matchSearch =
      !search.trim() ||
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.url.toLowerCase().includes(search.toLowerCase());
    return matchFolder && matchSearch;
  });

  return (
    <div className="space-y-2">
      {label && (
        <div className="flex items-center justify-between gap-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400">
            {label}
          </label>
          {hint && <span className="text-[11px] text-zinc-500">{hint}</span>}
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-zinc-950/80 border border-zinc-800 rounded-xl p-2.5">
        {/* Live Preview Thumbnail */}
        <div className="relative w-full sm:w-24 h-20 sm:h-16 rounded-lg overflow-hidden bg-zinc-900 border border-zinc-800 shrink-0 flex items-center justify-center">
          {value ? (
            <Image
              src={value}
              alt={label || "Preview"}
              fill
              unoptimized
              className={previewFit === "contain" ? "object-contain p-1.5" : "object-cover"}
            />
          ) : (
            <ImageIcon className="w-5 h-5 text-zinc-600" />
          )}
        </div>

        {/* Input & Actions */}
        <div className="flex-1 min-w-0 space-y-2">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full bg-zinc-900/90 border border-zinc-800 rounded-lg px-3 py-1.5 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-[#CD1D1D]"
          />

          <div className="flex flex-wrap items-center gap-2">
            <label
              className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                uploading
                  ? "bg-zinc-800 text-zinc-400 cursor-wait"
                  : "bg-[#CD1D1D] hover:bg-red-700 text-white"
              }`}
            >
              {uploading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Uploading...</span>
                </>
              ) : (
                <>
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Image</span>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                disabled={uploading}
                onChange={handleFileChange}
              />
            </label>

            <button
              type="button"
              onClick={openPicker}
              className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[11px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <FolderOpen className="w-3.5 h-3.5" />
              <span>Pick from Library</span>
            </button>

            {value && (
              <button
                type="button"
                onClick={() => onChange("")}
                className="px-2 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 text-[11px] flex items-center gap-1 cursor-pointer"
                title="Clear image"
              >
                <X className="w-3 h-3" />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {error && <p className="text-xs text-red-400">{error}</p>}

      {/* Visual Media Picker Modal */}
      {pickerOpen && (
        <div className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-4 border-b border-zinc-800 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-white">Choose Image from Library</h3>
                <p className="text-xs text-zinc-400">
                  Click any image to select it immediately.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPickerOpen(false)}
                className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-5 py-3 border-b border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {folders.map((folder) => (
                  <button
                    key={folder}
                    type="button"
                    onClick={() => setActiveFolder(folder)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${
                      activeFolder === folder
                        ? "bg-[#CD1D1D] text-white"
                        : "bg-zinc-900 text-zinc-400 hover:text-white"
                    }`}
                  >
                    {folder}
                  </button>
                ))}
              </div>
              <div className="relative w-full sm:w-52">
                <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search..."
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#CD1D1D]"
                />
              </div>
            </div>

            <div className="p-5 overflow-y-auto flex-1">
              {mediaLoading ? (
                <div className="py-12 text-center text-xs text-zinc-400 flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Loading images...
                </div>
              ) : filtered.length === 0 ? (
                <div className="py-12 text-center text-xs text-zinc-500">
                  No images found. Upload a new image using the Upload button.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {filtered.map((item) => {
                    const selected = value === item.url;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onChange(item.url);
                          setPickerOpen(false);
                        }}
                        className={`group text-left rounded-xl overflow-hidden border transition-all cursor-pointer ${
                          selected
                            ? "border-[#CD1D1D] ring-2 ring-[#CD1D1D]/40"
                            : "border-zinc-800 hover:border-zinc-600"
                        }`}
                      >
                        <div className="relative aspect-[16/10] bg-zinc-900">
                          <Image
                            src={item.url}
                            alt={item.name}
                            fill
                            unoptimized
                            className="object-cover"
                          />
                          {selected && (
                            <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#CD1D1D] text-white flex items-center justify-center">
                              <Check className="w-3 h-3" />
                            </span>
                          )}
                        </div>
                        <div className="px-2.5 py-1.5 bg-zinc-900/90 text-[11px] text-zinc-300 truncate">
                          {item.name}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
