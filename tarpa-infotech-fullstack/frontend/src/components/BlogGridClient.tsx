"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BlogPostItem } from "@/types/agency";
import { ArrowUpRight, Clock } from "lucide-react";

const CATEGORIES = [
  { key: "all", label: "All Insights" },
  { key: "engineering", label: "Engineering" },
  { key: "design", label: "UI/UX & Brand" },
  { key: "seo", label: "SEO & Growth" },
  { key: "agency", label: "Agency Insights" },
];

export default function BlogGridClient({ posts }: { posts: BlogPostItem[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filtered =
    activeCategory === "all"
      ? posts
      : posts.filter((post) => post.category === activeCategory);

  const featuredPost = filtered.find((p) => p.is_featured) || filtered[0];
  const remainingPosts = filtered.filter((p) => p.id !== featuredPost?.id);

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  return (
    <div>
      {/* Category Filter Pills */}
      <div className="mt-10 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
              activeCategory === cat.key
                ? "border-[#FF4D1C] bg-[#FF4D1C] text-white"
                : "border-white/10 bg-white/5 text-zinc-400 hover:text-white"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Featured Lead Article */}
      {featuredPost && (
        <Link
          href={`/blog/${featuredPost.slug}`}
          className="spotlight-card group mt-10 grid grid-cols-1 overflow-hidden rounded-2xl border border-white/10 bg-[#121217] transition hover:border-[#FF4D1C]/60 lg:grid-cols-12"
        >
          <div className="relative flex min-h-[260px] items-center justify-center bg-gradient-to-br from-[#FF4D1C]/20 via-black/60 to-sky-500/10 lg:col-span-6 overflow-hidden">
            {featuredPost.cover_image_url ? (
              <img
                src={featuredPost.cover_image_url}
                alt={featuredPost.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="p-8 font-mono text-xs uppercase tracking-widest text-[#FF4D1C]">
                FEATURED // {featuredPost.category_label}
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between p-7 md:p-10 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#FF4D1C]">
                <span>{featuredPost.category_label.toUpperCase()}</span>
                <span>•</span>
                <span className="inline-flex items-center gap-1 text-zinc-400">
                  <Clock className="h-3.5 w-3.5" /> {featuredPost.read_time_minutes} min read
                </span>
              </div>
              <h2 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl group-hover:text-[#FF4D1C] transition">
                {featuredPost.title}
              </h2>
              <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                {featuredPost.excerpt}
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-zinc-400">
              <span>
                By <strong className="text-white">{featuredPost.author_name}</strong> •{" "}
                {formatDate(featuredPost.published_at)}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[#FF4D1C]">
                Read Article <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </div>
        </Link>
      )}

      {/* Remaining Articles Grid */}
      {remainingPosts.length > 0 && (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {remainingPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="spotlight-card group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#121217] transition hover:-translate-y-1 hover:border-[#FF4D1C]/60"
            >
              <div>
                <div className="relative flex h-48 items-center justify-center bg-black/50 overflow-hidden">
                  {post.cover_image_url ? (
                    <img
                      src={post.cover_image_url}
                      alt={post.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <span className="font-mono text-xs text-zinc-500">
                      TARPA // INSIGHTS
                    </span>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between font-mono text-xs text-[#FF4D1C]">
                    <span>{post.category_label.toUpperCase()}</span>
                    <span className="text-zinc-500">{post.read_time_minutes} min</span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold group-hover:text-[#FF4D1C] transition">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 px-6 py-4 text-xs text-zinc-400">
                <span>{formatDate(post.published_at)}</span>
                <span className="font-mono text-[#FF4D1C]">Read →</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}