import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getBlogBySlug, getBlogById, getBlogs } from "@/lib/storage";
import { ArrowLeft, Clock, Calendar, Tag, User } from "lucide-react";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  
  // Try by slug first, then fallback to id
  let blog = await getBlogBySlug(slug);
  if (!blog) {
    blog = await getBlogById(slug);
  }

  if (!blog) {
    notFound();
  }

  // Split content by paragraphs or headings for clean layout
  const paragraphs = blog.content ? blog.content.split("\n\n") : [];

  return (
    <article className="min-h-screen bg-[#FAF8F5] text-[#111] pt-32 lg:pt-24 xl:pt-28 2xl:pt-32 pb-40 lg:pb-28 2xl:pb-40 px-6 lg:px-12 relative">
      {/* Back button */}
      <div className="fixed top-6 left-6 sm:top-8 sm:left-10 z-[100]">
        <Link
          href="/blogs"
          className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#111] hover:bg-[#CD1D1D] text-white transition-all shadow-lg font-helvetica font-bold text-xs sm:text-sm tracking-wider uppercase"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to Articles</span>
        </Link>
      </div>

      <div className="container mx-auto max-w-3xl">
        {/* Category & Meta */}
        <div className="flex flex-wrap items-center gap-3 mb-5 text-xs sm:text-sm text-zinc-500 font-normal">
          <span className="text-[#CD1D1D] tracking-wide uppercase">
            {blog.category}
          </span>
          <span className="w-1 h-1 rounded-full bg-zinc-300" />
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            {blog.date}
          </span>
          <span className="w-1 h-1 rounded-full bg-zinc-300" />
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            {blog.readTime || "5 min read"}
          </span>
        </div>

        {/* Title (Only normal bold text) */}
        <h1 className="font-helvetica font-bold text-2xl sm:text-4xl lg:text-[2.25rem] 2xl:text-[2.75rem] text-[#111] tracking-tight leading-[1.18] mb-6">
          {blog.title}
        </h1>

        {/* Excerpt / Lead */}
        {blog.excerpt && (
          <p className="font-helvetica font-normal text-base sm:text-lg text-zinc-600 leading-relaxed mb-8">
            {blog.excerpt}
          </p>
        )}

        {/* Cover Image */}
        {blog.img && (
          <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-md mb-10 bg-zinc-200">
            <Image
              src={blog.img}
              alt={blog.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Article Body */}
        <div className="max-w-none font-helvetica font-normal space-y-5 text-zinc-700 leading-[1.8] text-[15px] sm:text-base">
          {paragraphs.map((raw, idx) => {
            const p = raw.replace(/\*\*/g, "");
            if (p.startsWith("### ")) {
              return (
                <h3 key={idx} className="font-medium text-lg sm:text-xl text-[#111] pt-4 mb-1">
                  {p.replace("### ", "")}
                </h3>
              );
            }
            if (p.startsWith("## ")) {
              return (
                <h2 key={idx} className="font-medium text-xl sm:text-2xl text-[#111] pt-5 mb-2">
                  {p.replace("## ", "")}
                </h2>
              );
            }
            return (
              <p key={idx} className="leading-[1.8] whitespace-pre-line">
                {p}
              </p>
            );
          })}
        </div>

        {/* Author Byline */}
        <div className="mt-14 pt-6 border-t border-zinc-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#CD1D1D] text-white flex items-center justify-center font-medium text-base">
              Ω
            </div>
            <div>
              <div className="font-helvetica font-medium text-sm sm:text-base text-[#111]">
                {blog.author || "Dr. Abdussalam Omar"}
              </div>
              <div className="text-xs text-zinc-500">
                Global Leadership Coach &amp; Strategist
              </div>
            </div>
          </div>

          <Link
            href="/blogs"
            className="px-4 py-2 rounded-full bg-[#111] text-white font-medium text-xs tracking-wider uppercase hover:bg-[#CD1D1D] transition-colors shrink-0"
          >
            All Articles
          </Link>
        </div>
      </div>
    </article>
  );
}
