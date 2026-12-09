import Link from "next/link";
import { fetchSiteBootstrap } from "@/lib/api";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return buildPageMetadata("services", {
    title: "Services & Pricing — Web Development, Branding & SEO",
  });
}

export default async function ServicesIndexPage() {
  const { services, settings } = await fetchSiteBootstrap();
  const rate = parseFloat(settings.usd_to_npr_rate || "135");

  return (
    <main className="mx-auto max-w-7xl px-5 md:px-10 py-20">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-zinc-400">
        <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D1C]" />
        Capabilities & Packages
      </span>

      <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl">
        Full-stack <span className="text-[#FF4D1C]">services</span> built to scale.
      </h1>
      <p className="mt-4 max-w-2xl text-zinc-400">
        Transparent USD & NPR starting investments managed dynamically via our Kathmandu engineering studio.
      </p>

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((srv) => (
          <Link
            key={srv.id}
            href={`/services/${srv.slug}`}
            className="spotlight-card group rounded-2xl p-7 flex flex-col justify-between transition hover:-translate-y-1 hover:border-[#FF4D1C]/60"
          >
            <div>
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-[#FF4D1C]">
                  {srv.number} / {srv.category_label.toUpperCase()}
                </span>
                <span className="text-zinc-500">{srv.timeline}</span>
              </div>
              <h2 className="mt-4 text-2xl font-bold group-hover:text-[#FF4D1C] transition">
                {srv.title}
              </h2>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{srv.tagline}</p>

              <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm text-zinc-300">
                {srv.deliverables.map((d, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="text-[#FF4D1C]">→</span> {d}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
              <div>
                <div className="text-lg font-extrabold">
                  ${srv.base_price_usd.toLocaleString()} USD
                </div>
                <div className="font-mono text-xs text-zinc-500">
                  ≈ रू {Math.round(srv.base_price_usd * rate).toLocaleString()} NPR
                </div>
              </div>
              <span className="font-mono text-xs text-[#FF4D1C]">Explore →</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}