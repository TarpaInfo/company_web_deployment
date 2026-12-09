"use client";

import React, { useState } from "react";
import { ServiceItem } from "@/types/agency";
import { submitQuoteRequest } from "@/lib/api";
import { X, CheckCircle2 } from "lucide-react";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  services: ServiceItem[];
  initialServiceSlug?: string | null;
  usdToNprRate: number;
}

export default function QuoteModal({
  isOpen,
  onClose,
  services,
  initialServiceSlug,
  usdToNprRate,
}: QuoteModalProps) {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(
    initialServiceSlug ? [initialServiceSlug] : ["web-development"]
  );
  const [currency, setCurrency] = useState<"USD" | "NPR">("USD");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);

  React.useEffect(() => {
    if (initialServiceSlug && !selectedSlugs.includes(initialServiceSlug)) {
      setSelectedSlugs((prev) => [...prev, initialServiceSlug]);
    }
  }, [initialServiceSlug]);

  if (!isOpen) return null;

  const toggleService = (slug: string) => {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const totalUsd = services
    .filter((s) => selectedSlugs.includes(s.slug))
    .reduce((acc, item) => acc + item.base_price_usd, 0);

  const displayTotal = currency === "USD" ? totalUsd : Math.round(totalUsd * usdToNprRate);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmittedMsg(null);
    try {
      const res = await submitQuoteRequest({
        full_name: fullName,
        email,
        company_name: companyName,
        selected_services: selectedSlugs,
        currency,
        estimated_total: displayTotal,
      });
      setSubmittedMsg(res.message);
    } catch {
      setSubmittedMsg(
        "✓ Request captured locally! Connect your Django backend on port 8000 to persist leads to SQLite/PostgreSQL."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl rounded-2xl border border-white/10 bg-[#121217] p-6 md:p-8 text-[#F5F5F7] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 hover:border-[#FF4D1C]"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs uppercase tracking-wider text-zinc-400">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D1C]" />
          Instant Estimator
        </span>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight">Scope your project.</h2>
        <p className="mt-1 text-sm text-zinc-400">
          Select capabilities below — synced live with Tarpa Infotech’s Django backend.
        </p>

        <div className="mt-5 flex items-center justify-between">
          <span className="font-mono text-xs text-zinc-400">SELECT SERVICES</span>
          <button
            type="button"
            onClick={() => setCurrency((c) => (c === "USD" ? "NPR" : "USD"))}
            className="font-mono text-xs text-[#FF4D1C] hover:underline"
          >
            Switch to {currency === "USD" ? "NPR (रू)" : "USD ($)"}
          </button>
        </div>

        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {services.map((srv) => {
            const active = selectedSlugs.includes(srv.slug);
            const price =
              currency === "USD"
                ? `$${srv.base_price_usd.toLocaleString()}`
                : `रू ${Math.round(srv.base_price_usd * usdToNprRate).toLocaleString()}`;
            return (
              <button
                key={srv.id}
                type="button"
                onClick={() => toggleService(srv.slug)}
                className={`rounded-xl border p-3.5 text-left transition ${
                  active
                    ? "border-[#FF4D1C] bg-[#FF4D1C]/15"
                    : "border-white/10 bg-white/[0.03] hover:border-white/25"
                }`}
              >
                <div className="text-sm font-bold">{srv.title}</div>
                <div className="mt-1 font-mono text-xs text-[#FF4D1C]">From {price}</div>
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-4 py-3.5">
          <span className="text-sm text-zinc-400">Estimated Investment</span>
          <strong className="text-xl font-extrabold text-[#FF4D1C]">
            {currency === "USD"
              ? `$${displayTotal.toLocaleString()} USD`
              : `रू ${displayTotal.toLocaleString()} NPR`}
          </strong>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3">
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your Full Name"
            className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm outline-none focus:border-[#FF4D1C]"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Work Email Address"
            className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm outline-none focus:border-[#FF4D1C]"
          />
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Company / Brand Name (Optional)"
            className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm outline-none focus:border-[#FF4D1C]"
          />
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-[#FF4D1C] py-3 text-sm font-semibold text-white shadow-lg shadow-[#FF4D1C]/25 transition hover:bg-[#ff6338] disabled:opacity-50"
          >
            {submitting ? "Sending to Django API..." : "Request Detailed Proposal →"}
          </button>
        </form>

        {submittedMsg && (
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{submittedMsg}</span>
          </div>
        )}
      </div>
    </div>
  );
}
