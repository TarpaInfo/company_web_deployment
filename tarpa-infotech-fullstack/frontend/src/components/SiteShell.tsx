"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { BootstrapPayload } from "@/types/agency";
import QuoteModal from "./QuoteModal";
import { Sun, Moon, ArrowUpRight, Menu, X } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface SiteShellContextValue {
  theme: "dark" | "light";
  toggleTheme: () => void;
  openQuote: (serviceSlug?: string) => void;
}

const SiteShellContext = createContext<SiteShellContextValue>({
  theme: "dark",
  toggleTheme: () => {},
  openQuote: () => {},
});

export function useSiteShell() {
  return useContext(SiteShellContext);
}

interface SiteShellProps {
  data: BootstrapPayload;
  children: React.ReactNode;
}

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Our Work" },
  { href: "/blog", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export default function SiteShell({ data, children }: SiteShellProps) {
  const { settings, services } = data;
  const pathname = usePathname();

  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [prefillService, setPrefillService] = useState<string | null>(null);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Global Lenis + GSAP ScrollTrigger Lifecycle
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const rafCallback = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(rafCallback);
      lenis.destroy();
    };
  }, []);

  // Scroll to top & refresh ScrollTrigger on route navigation
  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileMenuOpen(false);
    const timer = setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => clearTimeout(timer);
  }, [pathname]);

  // Global Spotlight card mouse tracking
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    document.querySelectorAll<HTMLElement>(".spotlight-card").forEach((card) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  };

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  const openQuote = (serviceSlug?: string) => {
    setPrefillService(serviceSlug || null);
    setQuoteModalOpen(true);
  };

  const logoSrc = !logoError && settings.logo_url ? settings.logo_url : "/tarpa-logo.jpg";

  return (
    <SiteShellContext.Provider value={{ theme, toggleTheme, openQuote }}>
      <div onMouseMove={handleMouseMove} className="min-h-screen flex flex-col">
        {/* Sticky Glassmorphism Navbar */}
        <header className="fixed top-0 left-0 right-0 z-40 h-20 border-b border-white/10 bg-[#070709]/85 backdrop-blur-xl">
          <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5 md:px-10">
            <Link href="/" className="flex items-center gap-3 text-xl font-extrabold tracking-tight">
              <img
                src={logoSrc}
                alt={settings.legal_name}
                onError={() => setLogoError(true)}
                className={`h-10 w-10 rounded-lg object-contain ${
                  theme === "dark" ? "mix-blend-lighten" : "bg-[#070709] p-1"
                }`}
              />
              <span>
                {settings.company_name}
                <span className="text-[#FF4D1C]">.</span>
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
              <Link
                href="/"
                className={`transition hover:text-white ${
                  pathname === "/" ? "text-white font-semibold" : ""
                }`}
              >
                Home
              </Link>
              {NAV_LINKS.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`transition hover:text-white ${
                      isActive ? "text-[#FF4D1C] font-semibold" : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 hover:border-[#FF4D1C] transition"
                aria-label="Toggle Theme"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              <button
                onClick={() => openQuote()}
                className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#FF4D1C] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#FF4D1C]/25 hover:bg-[#ff6338] transition"
              >
                Get a Quote <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-white/10"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 top-20 z-30 flex flex-col gap-5 bg-[#070709] p-6 md:hidden">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="border-b border-white/10 pb-3 text-2xl font-bold"
            >
              Home
            </Link>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-white/10 pb-3 text-2xl font-bold"
              >
                {item.label}
              </Link>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openQuote();
              }}
              className="mt-2 rounded-full bg-[#FF4D1C] py-3.5 text-center font-semibold text-white"
            >
              Get a Quote →
            </button>
          </div>
        )}

        {/* Page Content */}
        <div className="flex-1 pt-20">{children}</div>

        {/* Shared Global Footer */}
        <footer className="border-t border-white/10 bg-[#0E0E12] pt-20 pb-10">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-zinc-400">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D1C]" />
              Ready To Scale?
            </span>
            <div>
              <button
                onClick={() => openQuote()}
                className="mt-4 text-left text-5xl font-extrabold tracking-tight sm:text-7xl"
              >
                Let’s <span className="text-[#FF4D1C]">build</span> together.
              </button>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 border-y border-white/10 py-10 md:grid-cols-4">
              <div>
                <div className="flex items-center gap-3">
                  <img
                    src={logoSrc}
                    alt={settings.legal_name}
                    className="h-11 w-11 rounded-lg object-contain mix-blend-lighten"
                  />
                  <div className="text-lg font-extrabold">{settings.legal_name}</div>
                </div>
                <p className="mt-3 text-sm text-zinc-400">
                  Full-stack Next.js, React & Django digital product engineering from Kathmandu to the world.
                </p>
              </div>

              <div className="text-sm text-zinc-400 space-y-2">
                <div className="font-mono text-xs text-zinc-500">NAVIGATION</div>
                <div className="flex flex-col space-y-1.5">
                  <Link href="/" className="hover:text-white transition">Home</Link>
                  <Link href="/about" className="hover:text-white transition">About Studio</Link>
                  <Link href="/services" className="hover:text-white transition">Services & Pricing</Link>
                  <Link href="/work" className="hover:text-white transition">Case Studies</Link>
                  <Link href="/contact" className="hover:text-white transition">Contact Us</Link>
                </div>
              </div>

              <div className="text-sm text-zinc-400 space-y-1.5">
                <div className="font-mono text-xs text-zinc-500">LOCATION & CONTACT</div>
                <p className="text-white">{settings.location}</p>
                <p>{settings.email}</p>
                <p>{settings.phone}</p>
              </div>

              <div className="text-sm text-zinc-400 space-y-1.5">
                <div className="font-mono text-xs text-zinc-500">CONNECT</div>
                <div className="flex flex-col space-y-1.5">
                  <a href={settings.linkedin_url} target="_blank" rel="noreferrer" className="hover:text-white">LinkedIn ↗</a>
                  <a href={settings.instagram_url} target="_blank" rel="noreferrer" className="hover:text-white">Instagram ↗</a>
                  <a href={settings.facebook_url} target="_blank" rel="noreferrer" className="hover:text-white">Facebook ↗</a>
                  <a href={settings.github_url} target="_blank" rel="noreferrer" className="hover:text-white">GitHub ↗</a>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-between gap-4 text-xs text-zinc-500">
              <span>© 2026 {settings.legal_name} All Rights Reserved.</span>
              <span>Powered by Next.js + React + Django</span>
            </div>
          </div>
        </footer>

        {/* Global Quote Estimator Modal */}
        <QuoteModal
          isOpen={quoteModalOpen}
          onClose={() => setQuoteModalOpen(false)}
          services={services}
          initialServiceSlug={prefillService}
          usdToNprRate={parseFloat(settings.usd_to_npr_rate || "135")}
        />
      </div>
    </SiteShellContext.Provider>
  );
}