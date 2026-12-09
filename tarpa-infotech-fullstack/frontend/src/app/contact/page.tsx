import { fetchSiteBootstrap } from "@/lib/api";
import { buildPageMetadata } from "@/lib/seo";
import ContactFormCard from "@/components/ContactFormCard";

export async function generateMetadata() {
  return buildPageMetadata("contact", {
    title: "Contact Us — Start Your Project in Kathmandu or Worldwide",
  });
}

export default async function ContactPage() {
  const { settings, services } = await fetchSiteBootstrap();

  return (
    <main className="mx-auto max-w-7xl px-5 md:px-10 py-20">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D1C]" />
            Contact Studio
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Let’s build your next <span className="text-[#FF4D1C]">flagship</span> product.
          </h1>
          <p className="mt-4 text-zinc-400 leading-relaxed">
            Send us your project goals and our Kathmandu engineering team will respond within 4 business hours.
          </p>

          <div className="mt-10 space-y-5 rounded-2xl border border-white/10 bg-[#121217] p-6 text-sm">
            <div>
              <div className="font-mono text-xs text-zinc-500">OFFICE LOCATION</div>
              <div className="mt-1 font-semibold">{settings.location}</div>
            </div>
            <div>
              <div className="font-mono text-xs text-zinc-500">EMAIL</div>
              <div className="mt-1 font-semibold text-[#FF4D1C]">{settings.email}</div>
            </div>
            <div>
              <div className="font-mono text-xs text-zinc-500">PHONE / WHATSAPP</div>
              <div className="mt-1 font-semibold">{settings.phone}</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactFormCard services={services} />
        </div>
      </div>
    </main>
  );
}