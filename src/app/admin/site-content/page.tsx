"use client";

import React, { useEffect, useState } from "react";
import { Save, Plus, Trash2, CheckCircle2, AlertCircle } from "lucide-react";
import type { Venture, HomeTestimonial } from "@/constants/siteContent";
import ImageUploadField from "@/components/admin/ImageUploadField";

export default function SiteContentAdminPage() {
  const [activeTab, setActiveTab] = useState<"ventures" | "homeTestimonials">("ventures");
  const [ventures, setVentures] = useState<Venture[]>([]);
  const [testimonials, setTestimonials] = useState<HomeTestimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    fetch("/api/admin/site-content")
      .then((res) => res.json())
      .then((json) => {
        if (json.success && json.data) {
          setVentures(json.data.ventures || []);
          setTestimonials(json.data.homeTestimonials || []);
        }
      })
      .catch(() => setStatus({ type: "error", text: "Failed to load site content" }))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setStatus(null);
    const payload =
      activeTab === "ventures"
        ? { key: "ventures", data: ventures }
        : { key: "homeTestimonials", data: testimonials };

    try {
      const res = await fetch("/api/admin/site-content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (json.success) {
        setStatus({ type: "success", text: "Saved and published to the live website." });
      } else {
        setStatus({ type: "error", text: json.error || "Failed to save changes" });
      }
    } catch {
      setStatus({ type: "error", text: "Network error while saving" });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="py-16 text-center text-sm text-zinc-500">Loading site content...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Site Content Manager</h1>
          <p className="text-sm text-zinc-400 mt-1">
            Manage homepage Ventures carousel cards, logos, and client testimonials with direct image uploads.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="px-5 py-2.5 rounded-xl bg-[#CD1D1D] hover:bg-red-700 disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-lg shadow-red-950/40"
        >
          <Save className="w-4 h-4" />
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      {status && (
        <div
          className={`p-3.5 rounded-xl flex items-center gap-2.5 text-xs font-medium border ${
            status.type === "success"
              ? "bg-emerald-950/40 border-emerald-800/60 text-emerald-300"
              : "bg-red-950/40 border-red-800/60 text-red-300"
          }`}
        >
          {status.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          )}
          <span>{status.text}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 border-b border-zinc-800 pb-3">
        <button
          type="button"
          onClick={() => setActiveTab("ventures")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
            activeTab === "ventures"
              ? "bg-[#CD1D1D] text-white"
              : "bg-zinc-900 text-zinc-400 hover:text-white"
          }`}
        >
          Ventures Carousel ({ventures.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("homeTestimonials")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
            activeTab === "homeTestimonials"
              ? "bg-[#CD1D1D] text-white"
              : "bg-zinc-900 text-zinc-400 hover:text-white"
          }`}
        >
          Home Testimonials ({testimonials.length})
        </button>
      </div>

      {activeTab === "ventures" && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                setVentures((prev) => [
                  ...prev,
                  {
                    id: `venture_${Date.now()}`,
                    name: "NEW VENTURE",
                    description: "",
                    image: "/images/generated/scene-1.jpg",
                    logo: "",
                    color: "#1B2E3C",
                  },
                ])
              }
              className="px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Venture Card
            </button>
          </div>

          {ventures.map((v, idx) => (
            <div
              key={v.id || idx}
              className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 space-y-4"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-zinc-400">
                  Card #{idx + 1} — {v.name}
                </span>
                <button
                  type="button"
                  onClick={() => setVentures((prev) => prev.filter((_, i) => i !== idx))}
                  className="text-zinc-500 hover:text-red-400 p-1 cursor-pointer"
                  title="Remove card"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] uppercase font-bold text-zinc-400 mb-1.5">
                    Title
                  </label>
                  <input
                    type="text"
                    value={v.name}
                    onChange={(e) => {
                      const next = [...ventures];
                      next[idx] = { ...v, name: e.target.value };
                      setVentures(next);
                    }}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase font-bold text-zinc-400 mb-1.5">
                    Background Color
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={v.color || "#121214"}
                      onChange={(e) => {
                        const next = [...ventures];
                        next[idx] = { ...v, color: e.target.value };
                        setVentures(next);
                      }}
                      className="h-9 w-12 rounded bg-zinc-950 border border-zinc-800 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={v.color}
                      onChange={(e) => {
                        const next = [...ventures];
                        next[idx] = { ...v, color: e.target.value };
                        setVentures(next);
                      }}
                      className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white font-mono"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] uppercase font-bold text-zinc-400 mb-1.5">
                    Image Position (optional)
                  </label>
                  <input
                    type="text"
                    value={v.imagePosition || ""}
                    onChange={(e) => {
                      const next = [...ventures];
                      next[idx] = { ...v, imagePosition: e.target.value };
                      setVentures(next);
                    }}
                    placeholder="center center"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase font-bold text-zinc-400 mb-1.5">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={v.description}
                  onChange={(e) => {
                    const next = [...ventures];
                    next[idx] = { ...v, description: e.target.value };
                    setVentures(next);
                  }}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ImageUploadField
                  label="Card Photo"
                  value={v.image}
                  onChange={(url) => {
                    const next = [...ventures];
                    next[idx] = { ...v, image: url };
                    setVentures(next);
                  }}
                />
                <ImageUploadField
                  label="Venture Logo"
                  value={v.logo || ""}
                  previewFit="contain"
                  onChange={(url) => {
                    const next = [...ventures];
                    next[idx] = { ...v, logo: url };
                    setVentures(next);
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "homeTestimonials" && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                setTestimonials((prev) => [
                  ...prev,
                  {
                    id: Date.now(),
                    name: "CLIENT NAME",
                    position: "Role, Company",
                    quote: "",
                    image: "/images/generated/portrait-1.jpg",
                  },
                ])
              }
              className="px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Testimonial
            </button>
          </div>

          {testimonials.map((t, idx) => (
            <div
              key={t.id}
              className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-zinc-400">
                  Testimonial #{idx + 1} — {t.name}
                </span>
                <button
                  type="button"
                  onClick={() => setTestimonials((prev) => prev.filter((_, i) => i !== idx))}
                  className="text-zinc-500 hover:text-red-400 p-1 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase font-bold text-zinc-400 mb-1.5">
                    Client Name
                  </label>
                  <input
                    type="text"
                    value={t.name}
                    onChange={(e) => {
                      const next = [...testimonials];
                      next[idx] = { ...t, name: e.target.value };
                      setTestimonials(next);
                    }}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase font-bold text-zinc-400 mb-1.5">
                    Title / Company
                  </label>
                  <input
                    type="text"
                    value={t.position}
                    onChange={(e) => {
                      const next = [...testimonials];
                      next[idx] = { ...t, position: e.target.value };
                      setTestimonials(next);
                    }}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase font-bold text-zinc-400 mb-1.5">
                  Quote
                </label>
                <textarea
                  rows={2}
                  value={t.quote}
                  onChange={(e) => {
                    const next = [...testimonials];
                    next[idx] = { ...t, quote: e.target.value };
                    setTestimonials(next);
                  }}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <ImageUploadField
                label="Portrait Image"
                value={t.image}
                onChange={(url) => {
                  const next = [...testimonials];
                  next[idx] = { ...t, image: url };
                  setTestimonials(next);
                }}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
