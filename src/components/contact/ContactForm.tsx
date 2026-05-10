"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, Loader } from "lucide-react";

const SERVICES_OPTIONS = [
  "New Roof Installation",
  "Roof Replacement",
  "Roof Repair",
  "Emergency Roofing",
  "Roof Inspection",
  "Gutters & Downspouts",
  "Storm Damage",
];

type FormState = "idle" | "submitting" | "success";

export default function ContactForm() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [selected, setSelected] = useState<string[]>([]);

  const toggleService = (s: string) => {
    setSelected((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    await new Promise((r) => setTimeout(r, 1800));
    setFormState("success");
  };

  if (formState === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center text-center py-16 px-6"
      >
        <div className="w-16 h-16 rounded-full bg-surface-high flex items-center justify-center mb-5 border border-brand-accent/30">
          <CheckCircle size={28} className="text-brand-accent" />
        </div>
        <h3 className="text-2xl font-bold text-on-surface mb-2" style={{ fontFamily: "var(--font-heading)" }}>
          Request Received!
        </h3>
        <p className="text-base text-on-surface-variant font-light max-w-sm" style={{ fontFamily: "var(--font-body)" }}>
          We&apos;ll review your request and get back to you within 24–48 hours. If it&apos;s
          urgent, call us directly at any time.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-on-surface-variant mb-1.5 tracking-wide" style={{ fontFamily: "var(--font-body)" }}>
            Full Name *
          </label>
          <input
            required
            type="text"
            placeholder="Jane Smith"
            className="w-full px-4 py-3 rounded bg-surface-high border border-outline-variant/40 text-on-surface text-sm placeholder:text-outline focus:outline-none focus:border-brand-accent transition-colors"
            style={{ fontFamily: "var(--font-body)" }}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-on-surface-variant mb-1.5 tracking-wide" style={{ fontFamily: "var(--font-body)" }}>
            Phone Number *
          </label>
          <input
            required
            type="tel"
            placeholder="(559) 555-0100"
            className="w-full px-4 py-3 rounded bg-surface-high border border-outline-variant/40 text-on-surface text-sm placeholder:text-outline focus:outline-none focus:border-brand-accent transition-colors"
            style={{ fontFamily: "var(--font-body)" }}
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-on-surface-variant mb-1.5 tracking-wide" style={{ fontFamily: "var(--font-body)" }}>
          Email Address *
        </label>
        <input
          required
          type="email"
          placeholder="jane@example.com"
          className="w-full px-4 py-3 rounded bg-surface-high border border-outline-variant/40 text-on-surface text-sm placeholder:text-outline focus:outline-none focus:border-brand-accent transition-colors"
          style={{ fontFamily: "var(--font-body)" }}
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-on-surface-variant mb-1.5 tracking-wide" style={{ fontFamily: "var(--font-body)" }}>
          Property Address
        </label>
        <input
          type="text"
          placeholder="123 Main St, Avenal, CA"
          className="w-full px-4 py-3 rounded bg-surface-high border border-outline-variant/40 text-on-surface text-sm placeholder:text-outline focus:outline-none focus:border-brand-accent transition-colors"
          style={{ fontFamily: "var(--font-body)" }}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-on-surface-variant mb-1.5 tracking-wide" style={{ fontFamily: "var(--font-body)" }}>
            Property Type
          </label>
          <select
            className="w-full px-4 py-3 rounded bg-surface-high border border-outline-variant/40 text-on-surface text-sm focus:outline-none focus:border-brand-accent transition-colors"
            style={{ fontFamily: "var(--font-body)" }}
          >
            <option value="">Select type</option>
            <option>Residential</option>
            <option>Commercial</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-on-surface-variant mb-1.5 tracking-wide" style={{ fontFamily: "var(--font-body)" }}>
            How Did You Hear About Us?
          </label>
          <select
            className="w-full px-4 py-3 rounded bg-surface-high border border-outline-variant/40 text-on-surface text-sm focus:outline-none focus:border-brand-accent transition-colors"
            style={{ fontFamily: "var(--font-body)" }}
          >
            <option value="">Select source</option>
            <option>Google Search</option>
            <option>Social Media</option>
            <option>Friend / Neighbor</option>
            <option>Radio / TV</option>
            <option>Other</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-on-surface-variant mb-3 tracking-wide" style={{ fontFamily: "var(--font-body)" }}>
          Services Needed
        </label>
        <div className="flex flex-wrap gap-2">
          {SERVICES_OPTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => toggleService(s)}
              className={`px-3 py-1.5 rounded text-xs font-semibold border transition-all ${
                selected.includes(s)
                  ? "border-brand-accent text-brand-accent bg-brand-accent/10"
                  : "border-outline-variant/40 text-on-surface-variant hover:border-outline"
              }`}
              style={{ fontFamily: "var(--font-body)" }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-on-surface-variant mb-1.5 tracking-wide" style={{ fontFamily: "var(--font-body)" }}>
          Brief Description
        </label>
        <textarea
          rows={4}
          placeholder="Tell us about your roofing situation..."
          className="w-full px-4 py-3 rounded bg-surface-high border border-outline-variant/40 text-on-surface text-sm placeholder:text-outline focus:outline-none focus:border-brand-accent transition-colors resize-none"
          style={{ fontFamily: "var(--font-body)" }}
        />
      </div>

      <button
        type="submit"
        disabled={formState === "submitting"}
        className="w-full flex items-center justify-center gap-2 py-4 font-semibold rounded text-inverse-on-surface text-sm transition-all hover:opacity-90 hover:shadow-[0_0_20px_rgba(201,84,30,0.4)] disabled:opacity-70"
        style={{ background: "linear-gradient(135deg, #c9541e, #fdba49)", fontFamily: "var(--font-body)" }}
      >
        {formState === "submitting" ? (
          <>
            <Loader size={16} className="animate-spin" />
            Sending Request...
          </>
        ) : (
          <>
            <Send size={16} />
            Request Free Quote
          </>
        )}
      </button>

      <p className="text-xs text-on-surface-variant text-center" style={{ fontFamily: "var(--font-body)" }}>
        No obligation · Honest advice · Response within 24–48 hours
      </p>
    </form>
  );
}
