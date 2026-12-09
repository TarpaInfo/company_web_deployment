import Link from "next/link";
import { fetchSiteBootstrap } from "@/lib/api";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return buildPageMetadata("work", {
    title: "Selected Work & Case Studies",
  });
}

export default async function WorkIndexPage() {
  const { projects } = await fetchSiteBootstrap();

  return (
    <main className="mx-auto max-w-7xl px-5 md:px-10 py-20">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-zinc-400">
        <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D1C]" />
        Portfolio & Case Studies
      </span>

      <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl">
        Engineered for <span className="text-[#FF4D1C]">measurable</span> outcomes.
      </h1>

      <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
        {projects.map((proj) => (
          <Link
            key={proj.id}
            href={`/work/${proj.slug}`}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-[#121217] transition hover:-translate-y-1 hover:border-[#FF4D1C]/60"
          >
            <div className="relative flex h-64 items-center justify-center bg-black/40 overflow-hidden">
              {proj.cover_image_url ? (
                <img
                  src={proj.cover_image_url}
                  alt={proj.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              ) : (
                <div
                  className="h-40 w-40 rounded-full blur-2xl opacity-40"
                  style={{ backgroundColor: proj.accent_color }}
                />
              )}
              <span className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-xs text-white">
                READ CASE STUDY ↗
              </span>
            </div>

            <div className="p-7">
              <div className="flex items-center justify-between font-mono text-xs text-[#FF4D1C]">
                <span>{proj.category_label.toUpperCase()} • {proj.year}</span>
                <span>{proj.metrics}</span>
              </div>
              <h2 className="mt-2 text-2xl font-bold group-hover:text-[#FF4D1C] transition">
                {proj.title}
              </h2>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{proj.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {proj.tech_stack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}