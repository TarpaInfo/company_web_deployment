import { fetchBlogPosts } from "@/lib/api";
import { buildPageMetadata } from "@/lib/seo";
import BlogGridClient from "@/components/BlogGridClient";

export async function generateMetadata() {
  return buildPageMetadata("blog", {
    title: "Insights & Engineering Blog — Next.js, Django, Design & SEO",
    description:
      "Practical engineering playbooks, UI/UX design systems, and technical SEO strategies from Tarpa Infotech Pvt. Ltd. in Kathmandu, Nepal.",
  });
}

export default async function BlogIndexPage() {
  const posts = await fetchBlogPosts();

  return (
    <main className="mx-auto max-w-7xl px-5 md:px-10 py-20">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-zinc-400">
        <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D1C]" />
        Insights & Playbooks
      </span>

      <h1 className="mt-6 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-6xl">
        Engineering <span className="text-[#FF4D1C]">ideas</span> that compound growth.
      </h1>
      <p className="mt-4 max-w-2xl text-zinc-400 leading-relaxed">
        Deep dives into Next.js 15, React, Django architecture, brand systems, and organic search performance from our Kathmandu studio.
      </p>

      <BlogGridClient posts={posts} />
    </main>
  );
}