"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BootstrapPayload, PortfolioProjectItem } from "@/types/agency";
import { useSiteShell } from "./SiteShell";
import { ArrowUpRight, Plus, ChevronLeft, ChevronRight, X } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  data: BootstrapPayload;
}

export default function AgencyExperience({ data }: Props) {
  const { settings, metrics, journey, services, projects, testimonials, faqs } = data;
  const { openQuote } = useSiteShell();
  const containerRef = useRef<HTMLDivElement>(null);

  const [serviceFilter, setServiceFilter] = useState<string>("all");
  const [expandedService, setExpandedService] = useState<string | null>("web-development");
  const [workFilter, setWorkFilter] = useState<string>("all");
  const [activeCase, setActiveCase] = useState<PortfolioProjectItem | null>(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<number | null>(faqs[0]?.id ?? null);

  useEffect(() => {
    if (testimonials.length <= 1) return;
    const timer = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-stagger",
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power3.out" }
      );

      gsap.to(".marquee-row-1", {
        xPercent: -50,
        repeat: -1,
        duration: 24,
        ease: "none",
      });

      gsap.fromTo(
        ".marquee-row-2",
        { xPercent: -50 },
        { xPercent: 0, repeat: -1, duration: 28, ease: "none" }
      );

      gsap.to(".manifesto-word", {
        opacity: 1,
        stagger: 0.08,
        ease: "none",
        scrollTrigger: {
          trigger: "#manifesto",
          start: "top 75%",
          end: "bottom 45%",
          scrub: 0.4,
        },
      });

      document.querySelectorAll<HTMLElement>(".metric-counter").forEach((el) => {
        const target = parseFloat(el.dataset.target || "0");
        const prefix = el.dataset.prefix || "";
        const suffix = el.dataset.suffix || "";
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        const obj = { val: 0 };

        ScrollTrigger.create({
          trigger: el,
          start: "top 85%",
          once: true,
          onEnter: () => {
            gsap.to(obj, {
              val: target,
              duration: 1.6,
              ease: "power3.out",
              onUpdate: () => {
                el.textContent = `${prefix}${obj.val.toFixed(decimals)}${suffix}`;
              },
            });
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const filteredServices =
    serviceFilter === "all" ? services : services.filter((s) => s.category === serviceFilter);
  const filteredProjects =
    workFilter === "all" ? projects : projects.filter((p) => p.category === workFilter);
  const currentTestimonial = testimonials[testimonialIndex] || testimonials[0];

  return (
    <div ref={containerRef}>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="pointer-events-none absolute -top-28 -right-24 h-[520px] w-[520px] rounded-full bg-[#FF4D1C]/20 blur-[110px]" />

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-zinc-400">
              <span className="h-2 w-2 rounded-full bg-[#FF4D1C] shadow-[0_0_10px_#FF4D1C]" />
              NEXT.JS + REACT + DJANGO ENGINEERING STUDIO
            </div>

            <h1 className="hero-stagger mt-6 text-5xl font-extrabold leading-[1.03] tracking-tight sm:text-6xl lg:text-7xl">
              Inspiring <span className="text-[#FF4D1C]">vision</span>
              <br />
              into reality.
            </h1>

            <p className="hero-stagger mt-6 max-w-xl text-base md:text-lg text-zinc-400 leading-relaxed">
              {settings.sub_headline}
            </p>

            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => openQuote()}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF4D1C] px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#FF4D1C]/25 hover:bg-[#ff6338] transition"
              >
                Start Your Project <ArrowUpRight className="h-4 w-4" />
              </button>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold hover:border-[#FF4D1C] transition"
              >
                Explore Selected Work
              </Link>
            </div>
          </div>

          {/* Live Full-Stack Telemetry Showcase */}
          <div className="hero-stagger lg:col-span-5">
            <div className="spotlight-card rounded-2xl p-6 md:p-8 shadow-2xl">
              <div className="flex items-center justify-between font-mono text-xs text-zinc-400">
                <span>TARPA.STACK // LIVE TELEMETRY</span>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-emerald-400">
                  ● 99.98% UPTIME
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3.5">
                <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                  <div className="text-2xl font-extrabold">0.4s</div>
                  <div className="mt-1 text-xs text-zinc-400">Next.js SSR First Paint</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                  <div className="text-2xl font-extrabold text-[#FF4D1C]">99/100</div>
                  <div className="mt-1 text-xs text-zinc-400">Lighthouse Performance</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                  <div className="text-2xl font-extrabold">Django 5</div>
                  <div className="mt-1 text-xs text-zinc-400">REST API + Admin CMS</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                  <div className="text-2xl font-extrabold">3–5 Wks</div>
                  <div className="mt-1 text-xs text-zinc-400">Concept to Launch</div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs text-zinc-400">
                <span>REACT 19 • NEXT.JS 15 • DJANGO</span>
                <span className="text-[#FF4D1C]">KTM → GLOBAL</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DUAL INFINITE MARQUEE */}
      <div className="overflow-hidden border-y border-white/10 bg-white/[0.02] py-4 space-y-2.5">
        <div className="marquee-row-1 flex w-max gap-8 font-mono text-xs font-semibold tracking-widest text-zinc-400">
          {[
            "NEXT.JS 15 SSR",
            "REACT 19 INTERFACES",
            "DJANGO REST FRAMEWORK",
            "GSAP MOTION DESIGN",
            "BRAND IDENTITY",
            "TECHNICAL SEO",
            "NEXT.JS 15 SSR",
            "REACT 19 INTERFACES",
            "DJANGO REST FRAMEWORK",
            "GSAP MOTION DESIGN",
            "BRAND IDENTITY",
            "TECHNICAL SEO",
          ].map((item, idx) => (
            <span key={idx} className="flex items-center gap-8">
              {item} <span className="text-[#FF4D1C]">✦</span>
            </span>
          ))}
        </div>
        <div className="marquee-row-2 flex w-max gap-8 font-mono text-xs font-semibold tracking-widest text-zinc-500">
          {[
            "KATHMANDU TO GLOBAL",
            "99.9% CLOUD UPTIME",
            "CONVERSION ARCHITECTURE",
            "CUSTOM E-COMMERCE",
            "POSTGRESQL & DOCKER",
            "KATHMANDU TO GLOBAL",
            "99.9% CLOUD UPTIME",
            "CONVERSION ARCHITECTURE",
            "CUSTOM E-COMMERCE",
            "POSTGRESQL & DOCKER",
          ].map((item, idx) => (
            <span key={idx} className="flex items-center gap-8">
              {item} <span className="text-[#FF4D1C]">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3. HOW WE THINK (MANIFESTO) */}
      <section id="manifesto" className="border-b border-white/10 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D1C]" />
            How We Think
          </span>
          <p className="mt-8 max-w-4xl text-3xl font-bold leading-snug tracking-tight sm:text-4xl md:text-5xl">
            {[
              { text: "We", accent: false },
              { text: "bring", accent: false },
              { text: "bold", accent: true },
              { text: "ideas", accent: true },
              { text: "to", accent: false },
              { text: "life", accent: false },
              { text: "through", accent: false },
              { text: "thoughtful", accent: false },
              { text: "design,", accent: false },
              { text: "Next.js", accent: true },
              { text: "&", accent: false },
              { text: "Django", accent: true },
              { text: "engineering,", accent: false },
              { text: "and", accent: false },
              { text: "immersive", accent: false },
              { text: "motion", accent: false },
              { text: "that", accent: false },
              { text: "helps", accent: false },
              { text: "brands", accent: true },
              { text: "grow.", accent: true },
            ].map((w, i) => (
              <span
                key={i}
                className={`manifesto-word inline-block mr-2.5 opacity-20 ${
                  w.accent ? "text-[#FF4D1C]" : ""
                }`}
              >
                {w.text}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* 4. GROWTH JOURNEY */}
      <section id="journey" className="border-b border-white/10 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D1C]" />
                Growth Blueprint
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
                We build brands that grow businesses.
              </h2>
            </div>
            <p className="max-w-md text-zinc-400">
              From initial strategy to full-stack Next.js & Django deployment, every step compounds trust and revenue.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {journey.map((step) => (
              <article
                key={step.id}
                className="spotlight-card rounded-2xl p-6 transition hover:-translate-y-1 hover:border-[#FF4D1C]/50"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FF4D1C] font-mono text-xs font-bold text-[#FF4D1C]">
                  {step.step_number}
                </div>
                <h3 className="mt-5 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-xs font-semibold text-zinc-200">{step.summary}</p>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{step.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. METRICS */}
      <section className="border-b border-white/10 py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((m) => (
              <div key={m.id} className="spotlight-card rounded-2xl p-7">
                <div
                  className="metric-counter text-4xl font-extrabold tracking-tight md:text-5xl"
                  data-target={m.value}
                  data-prefix={m.prefix}
                  data-suffix={m.suffix}
                  data-decimals={m.decimals}
                >
                  {m.prefix}0{m.suffix}
                </div>
                <h3 className="mt-3 text-base font-bold">{m.label}</h3>
                <p className="mt-1 text-sm text-zinc-400">{m.sublabel}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SERVICES */}
      <section id="services" className="border-b border-white/10 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D1C]" />
                Our Services
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
                Everything under one roof.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: "all", label: "All Capabilities" },
                { key: "engineering", label: "Engineering" },
                { key: "design", label: "Design & Brand" },
                { key: "growth", label: "Growth & SEO" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setServiceFilter(tab.key)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                    serviceFilter === tab.key
                      ? "border-[#FF4D1C] bg-[#FF4D1C] text-white"
                      : "border-white/10 bg-white/5 text-zinc-400 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((srv) => {
              const isExpanded = expandedService === srv.slug;
              return (
                <article
                  key={srv.id}
                  onClick={() => setExpandedService(isExpanded ? null : srv.slug)}
                  className="spotlight-card cursor-pointer rounded-2xl p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-[#FF4D1C]">
                        {srv.number} / {srv.category_label.toUpperCase()}
                      </span>
                      <span className="text-zinc-500">{srv.timeline}</span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold">{srv.title}</h3>
                    <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{srv.tagline}</p>

                    {isExpanded && (
                      <div className="mt-5 border-t border-white/10 pt-4">
                        <ul className="space-y-2 text-sm text-zinc-300">
                          {srv.deliverables.map((item, i) => (
                            <li key={i} className="flex items-center gap-2">
                              <span className="text-[#FF4D1C]">→</span> {item}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-5 flex flex-wrap items-center gap-2.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openQuote(srv.slug);
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#FF4D1C] px-4 py-2 text-xs font-semibold text-white"
                          >
                            Estimate {srv.title} →
                          </button>
                          <Link
                            href={`/services/${srv.slug}`}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3.5 py-2 text-xs font-semibold hover:border-[#FF4D1C]"
                          >
                            Details ↗
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between font-mono text-xs text-[#FF4D1C]">
                    <span>{isExpanded ? "− Hide deliverables" : "+ View deliverables"}</span>
                    <Link
                      href={`/services/${srv.slug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="text-zinc-400 hover:text-white"
                    >
                      Open Page ↗
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. SELECTED WORKS */}
      <section id="work" className="border-b border-white/10 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D1C]" />
                Recent Works
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
                Work that speaks for itself.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: "all", label: "All Projects" },
                { key: "ecommerce", label: "E-Commerce" },
                { key: "travel", label: "Travel & Trek" },
                { key: "web", label: "Creative Websites" },
                { key: "branding", label: "Branding" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setWorkFilter(tab.key)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                    workFilter === tab.key
                      ? "border-[#FF4D1C] bg-[#FF4D1C] text-white"
                      : "border-white/10 bg-white/5 text-zinc-400 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
            {filteredProjects.map((proj) => (
              <article
                key={proj.id}
                onClick={() => setActiveCase(proj)}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#121217] transition hover:-translate-y-1 hover:border-[#FF4D1C]/50"
              >
                <div className="relative flex h-60 items-center justify-center bg-black/40 overflow-hidden">
                  {proj.cover_image_url ? (
                    <img
                      src={proj.cover_image_url}
                      alt={proj.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className="h-36 w-36 rounded-full blur-2xl opacity-40"
                      style={{ backgroundColor: proj.accent_color }}
                    />
                  )}
                  <span className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-xs text-white">
                    QUICK PREVIEW ↗
                  </span>
                </div>

                <div className="p-7">
                  <div className="flex items-center justify-between font-mono text-xs text-[#FF4D1C]">
                    <span>{proj.category_label.toUpperCase()}</span>
                    <span>{proj.metrics}</span>
                  </div>
                  <h3 className="mt-2 text-2xl font-bold">{proj.title}</h3>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{proj.summary}</p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-2">
                      {proj.tech_stack.map((tech, idx) => (
                        <span
                          key={idx}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/work/${proj.slug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="font-mono text-xs text-[#FF4D1C] hover:underline"
                    >
                      Full Case Study →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      {currentTestimonial && (
        <section className="border-b border-white/10 py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-zinc-400">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D1C]" />
              Client Trust
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Trusted by ambitious founders.
            </h2>

            <div className="mt-10 max-w-4xl rounded-2xl border border-white/10 bg-[#121217] p-8 md:p-12">
              <p className="text-xl font-semibold leading-relaxed sm:text-2xl">
                “{currentTestimonial.quote}”
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="font-bold">{currentTestimonial.author}</div>
                  <div className="text-sm text-zinc-400">{currentTestimonial.role}</div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      setTestimonialIndex(
                        (prev) => (prev - 1 + testimonials.length) % testimonials.length
                      )
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 hover:border-[#FF4D1C]"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() =>
                      setTestimonialIndex((prev) => (prev + 1) % testimonials.length)
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 hover:border-[#FF4D1C]"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 9. FAQs */}
      <section id="faq" className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D1C]" />
                FAQs
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
                Answers before you ask.
              </h2>
            </div>
            <Link
              href="/contact"
              className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold hover:border-[#FF4D1C]"
            >
              Talk to Our Team →
            </Link>
          </div>

          <div className="mt-10 max-w-3xl space-y-3">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-xl border border-white/10 bg-[#121217] overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between px-6 py-4 text-left font-bold"
                  >
                    <span>{faq.question}</span>
                    <Plus
                      className={`h-5 w-5 text-[#FF4D1C] transition-transform ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-zinc-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CASE STUDY QUICK PREVIEW MODAL */}
      {activeCase && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={() => setActiveCase(null)}
        >
          <div
            className="relative w-full max-w-xl rounded-2xl border border-white/10 bg-[#121217] p-7 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveCase(null)}
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs text-[#FF4D1C]">
              {activeCase.category_label.toUpperCase()} • {activeCase.year}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold">{activeCase.title}</h2>
            <p className="mt-1 font-mono text-xs text-zinc-400">
              Client: {activeCase.client} | Impact: {activeCase.metrics}
            </p>
            <p className="mt-4 text-sm text-zinc-300 leading-relaxed">{activeCase.summary}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {activeCase.tech_stack.map((t, idx) => (
                <span
                  key={idx}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => {
                  setActiveCase(null);
                  openQuote("web-development");
                }}
                className="rounded-full bg-[#FF4D1C] px-6 py-3 text-sm font-semibold text-white"
              >
                Build a Similar Project →
              </button>
              <Link
                href={`/work/${activeCase.slug}`}
                onClick={() => setActiveCase(null)}
                className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold hover:border-[#FF4D1C]"
              >
                Full Case Study Page ↗
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}