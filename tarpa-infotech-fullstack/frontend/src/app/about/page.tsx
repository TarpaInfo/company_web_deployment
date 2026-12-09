import { fetchSiteBootstrap } from "@/lib/api";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return buildPageMetadata("about", {
    title: "About Us — Kathmandu Full-Stack Engineering & Brand Studio",
  });
}

export default async function AboutPage() {
  const { settings, metrics, journey } = await fetchSiteBootstrap();

  return (
    <main className="mx-auto max-w-7xl px-5 md:px-10 py-20">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-zinc-400">
        <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D1C]" />
        About {settings.company_name}
      </span>

      <h1 className="mt-6 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-6xl">
        Engineering high-growth digital products from <span className="text-[#FF4D1C]">Kathmandu</span> to the world.
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-zinc-400 leading-relaxed">
        {settings.sub_headline} Based in {settings.location}, {settings.legal_name} unites product strategy, Next.js & React frontend craftsmanship, and resilient Django API architecture.
      </p>

      {/* Metrics */}
      <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => (
          <div key={m.id} className="spotlight-card rounded-2xl p-7">
            <div className="text-4xl font-extrabold text-[#FF4D1C]">
              {m.prefix}{m.value}{m.suffix}
            </div>
            <h2 className="mt-3 text-base font-bold">{m.label}</h2>
            <p className="mt-1 text-sm text-zinc-400">{m.sublabel}</p>
          </div>
        ))}
      </div>

      {/* Execution Process */}
      <div className="mt-20">
        <h2 className="text-3xl font-extrabold">Our 5-Stage Growth Blueprint</h2>
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-5">
          {journey.map((step) => (
            <div key={step.id} className="spotlight-card rounded-2xl p-6">
              <span className="font-mono text-xs font-bold text-[#FF4D1C]">{step.step_number}</span>
              <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{step.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}