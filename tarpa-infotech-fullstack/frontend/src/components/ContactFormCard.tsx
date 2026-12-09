"use client";

import React, { useState } from "react";
import { ServiceItem } from "@/types/agency";
import { submitQuoteRequest } from "@/lib/api";

export default function ContactFormCard({ services }: { services: ServiceItem[] }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [selectedService, setSelectedService] = useState(services[0]?.title || "Web Development");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const matched = services.find((s) => s.title === selectedService);
      const res = await submitQuoteRequest({
        full_name: fullName,
        email,
        company_name: companyName,
        selected_services: [selectedService],
        currency: "USD",
        estimated_total: matched?.base_price_usd || 0,
        notes,
      });
      setStatus("success");
      setMessage(res.message || "Inquiry sent successfully!");
      setFullName("");
      setEmail("");
      setCompanyName("");
      setNotes("");
    } catch {
      setStatus("error");
      setMessage("Could not submit inquiry. Please verify the Django server is running.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-[#121217] p-7 md:p-9 space-y-5"
    >
      <h2 className="text-2xl font-bold">Send Project Inquiry</h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block font-mono text-xs text-zinc-400 mb-1.5">FULL NAME *</label>
          <input
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Aarav Shrestha"
            className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm focus:border-[#FF4D1C] focus:outline-none"
          />
        </div>
        <div>
          <label className="block font-mono text-xs text-zinc-400 mb-1.5">WORK EMAIL *</label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm focus:border-[#FF4D1C] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block font-mono text-xs text-zinc-400 mb-1.5">COMPANY / BRAND</label>
          <input
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Tarpa Ventures"
            className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm focus:border-[#FF4D1C] focus:outline-none"
          />
        </div>
        <div>
          <label className="block font-mono text-xs text-zinc-400 mb-1.5">PRIMARY SERVICE</label>
          <select
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#0c0c10] px-4 py-3 text-sm focus:border-[#FF4D1C] focus:outline-none"
          >
            {services.map((srv) => (
              <option key={srv.id} value={srv.title}>
                {srv.title} (${srv.base_price_usd})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block font-mono text-xs text-zinc-400 mb-1.5">PROJECT DETAILS *</label>
        <textarea
          required
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Tell us about your timeline, features, and goals..."
          className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm focus:border-[#FF4D1C] focus:outline-none"
        />
      </div>

      {status === "success" && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-300">
          ✓ {message}
        </div>
      )}
      {status === "error" && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
          {message}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-full bg-[#FF4D1C] py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#FF4D1C]/25 hover:bg-[#ff6338] transition disabled:opacity-60"
      >
        {status === "submitting" ? "Sending to Django Backend..." : "Submit Inquiry →"}
      </button>
    </form>
  );
}