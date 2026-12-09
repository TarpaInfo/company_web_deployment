import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchBlogPostBySlug, fetchBlogPosts, fetchSiteBootstrap } from "@/lib/api";
import { buildPageMetadata } from "@/lib/seo";
import { Clock } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await fetchBlogPostBySlug(slug);
  if (!post) return buildPageMetadata("blog");

  return buildPageMetadata("blog", {
    title: post.meta_title || `${post.title} | Tarpa Infotech Insights`,
    description: post.meta_description || post.excerpt,
    keywords: post.meta_keywords,
    image: post.og_image_url || post.cover_image_url,
  });
}

function renderRichContent(content: string) {
  const blocks = content.split(/\n\n+/);

  return blocks.map((block, idx) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith("### ")) {
      return (
        <h3 key={idx} className="mt-8 mb-3 text-xl font-bold text-white">
          {trimmed.replace(/^###\s+/, "")}
        </h3>
      );
    }

    if (trimmed.startsWith("## ")) {
      return (
        <h2 key={idx} className="mt-10 mb-4 text-2xl font-extrabold text-white sm:text-3xl">
          {trimmed.replace(/^##\s+/, "")}
        </h2>
      );
    }

    if (trimmed.startsWith("- ")) {
      const items = trimmed.split("\n").map((line) => line.replace(/^-\s+/, ""));
      return (
        <ul key={idx} className="my-5 space-y-2.5 pl-1 text-zinc-300">
          {items.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="mt-1 text-[#FF4D1C]">→</span>
              <span>{item.replace(/\*\*(.*?)\*\*/g, "$1")}</span>
            </li>
          ))}
        </ul>
      );
    }

    return (
      <p key={idx} className="my-5 text-base md:text-lg leading-relaxed text-zinc-300">
        {trimmed.replace(/\*\*(.*?)\*\*/g, "$1")}
      </p>
    );
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, allPosts, { settings }] = await Promise.all([
    fetchBlogPostBySlug(slug),
    fetchBlogPosts(),
    fetchSiteBootstrap(),
  ]);

  if (!post) notFound();

  const relatedPosts = allPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const publishedDate = new Date(post.published_at).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.meta_description || post.excerpt,
    image: post.og_image_url || post.cover_image_url || settings.logo_url,
    datePublished: post.published_at,
    dateModified: post.updated_at,
    author: {
      "@type": "Person",
      name: post.author_name,
    },
    publisher: {
      "@type": "Organization",
      name: settings.legal_name,
    },
  };

  return (
    <article className="mx-auto max-w-4xl px-5 md:px-10 py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
        href="/blog"
        className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400 hover:text-[#FF4D1C] transition"
      >
        ← BACK TO ALL INSIGHTS
      </Link>

      <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs text-[#FF4D1C]">
        <span>{post.category_label.toUpperCase()}</span>
        <span>•</span>
        <span className="inline-flex items-center gap-1 text-zinc-400">
          <Clock className="h-3.5 w-3.5" /> {post.read_time_minutes} min read
        </span>
        <span>•</span>
        <span className="text-zinc-400">{publishedDate}</span>
      </div>

      <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl leading-tight">
        {post.title}
      </h1>

      <p className="mt-5 text-lg text-zinc-400 leading-relaxed border-l-2 border-[#FF4D1C] pl-4">
        {post.excerpt}
      </p>

      <div className="mt-6 flex items-center gap-3 text-sm">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF4D1C]/20 font-mono text-xs font-bold text-[#FF4D1C]">
          TI
        </div>
        <div>
          <div className="font-bold">{post.author_name}</div>
          <div className="text-xs text-zinc-400">{post.author_role}</div>
        </div>
      </div>

      {post.cover_image_url && (
        <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
          <img
            src={post.cover_image_url}
            alt={post.title}
            className="w-full max-h-[460px] object-cover"
          />
        </div>
      )}

      {/* Article Body */}
      <div className="mt-10 border-t border-white/10 pt-8">
        {renderRichContent(post.content)}
      </div>

      {/* CTA Banner */}
      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#121217] p-7">
        <div>
          <h2 className="text-xl font-bold">Need help implementing this for your platform?</h2>
          <p className="mt-1 text-sm text-zinc-400">
            Talk directly with {settings.legal_name}’s engineering & SEO team.
          </p>
        </div>
        <Link
          href="/contact"
          className="rounded-full bg-[#FF4D1C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#ff6338] transition"
        >
          Book a Strategy Call →
        </Link>
      </div>

      {/* Related Articles */}
      {relatedPosts.length > 0 && (
        <div className="mt-16 border-t border-white/10 pt-10">
          <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
            Continue Reading
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.id}
                href={`/blog/${rel.slug}`}
                className="rounded-xl border border-white/10 bg-[#121217] p-5 hover:border-[#FF4D1C]/50 transition"
              >
                <div className="font-mono text-xs text-[#FF4D1C]">{rel.category_label}</div>
                <div className="mt-2 font-bold">{rel.title}</div>
                <div className="mt-2 text-xs text-zinc-400">{rel.read_time_minutes} min read →</div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}