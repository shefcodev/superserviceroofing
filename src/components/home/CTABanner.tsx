"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Phone, ArrowRight } from "lucide-react";
import { BUSINESS } from "@/lib/data";

export default function CTABanner() {
  return (
    <section className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1763665814538-8ba04597286c?auto=format&fit=crop&w=1920&q=80"
          alt="Roofers installing new roof tiles"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-surface-base/80" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(201,84,30,0.3) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-accent mb-4"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Free Estimates · No Obligation
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-on-surface mb-5 leading-tight"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Your Roof Deserves the
          <br />
          <span
            className="italic"
            style={{
              background: "linear-gradient(135deg, #c9541e, #fdba49)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Best Protection.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-on-surface-variant mb-10 max-w-xl mx-auto font-light"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Get a detailed, honest estimate with no pressure and no hidden fees.
          We&apos;ll inspect your roof and tell you exactly what it needs.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold rounded text-inverse-on-surface text-base transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,84,30,0.5)] hover:scale-[1.02]"
            style={{
              background: "linear-gradient(135deg, #c9541e, #fdba49)",
              fontFamily: "var(--font-body)",
            }}
          >
            Schedule Free Inspection
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold rounded border border-outline-variant/50 text-on-surface text-base transition-all hover:border-brand-accent hover:text-brand-primary"
            style={{ fontFamily: "var(--font-body)" }}
          >
            <Phone size={16} className="text-brand-accent" />
            Call {BUSINESS.phone}
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-xs text-on-surface-variant mt-6"
          style={{ fontFamily: "var(--font-body)" }}
        >
          48-hour on-site response guaranteed · Serving Avenal, Visalia & surrounding Central California
        </motion.p>
      </div>
    </section>
  );
}
