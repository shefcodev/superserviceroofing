"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Phone, Star, Shield, Clock, ArrowRight } from "lucide-react";
import { BUSINESS } from "@/lib/data";

const TRUST_PILLS = [
  { icon: Star, text: "5.0★ Google Rating" },
  { icon: Shield, text: "Licensed & Insured" },
  { icon: Clock, text: "24/7 Emergency" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1735987928098-c512af56d1a9?auto=format&fit=crop&w=1920&q=85"
          alt="California residential home with quality roof"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-surface-base via-surface-base/85 to-surface-base/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-base via-transparent to-surface-base/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 pt-32 pb-20 w-full">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-6"
          >
            <div className="h-px w-8 bg-brand-accent" />
            <span
              className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-accent"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Avenal &amp; Central Valley&apos;s Trusted Roofers
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="text-on-surface">Roofing Done</span>
            <br />
            <span
              className="italic"
              style={{
                background: "linear-gradient(135deg, #c9541e 0%, #fdba49 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Right.
            </span>{" "}
            <span className="text-on-surface">By People</span>
            <br />
            <span className="text-on-surface">You Can Trust.</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-lg md:text-xl text-on-surface-variant leading-relaxed mb-10 font-light max-w-xl"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Family-owned and operated in Avenal since 2019. From emergency
            repairs to complete replacements — we treat every roof like it&apos;s
            our own family&apos;s home.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold rounded text-inverse-on-surface text-base transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,84,30,0.5)] hover:scale-[1.02]"
              style={{
                background: "linear-gradient(135deg, #c9541e, #fdba49)",
                fontFamily: "var(--font-body)",
              }}
            >
              Get a Free Quote
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold rounded border border-outline-variant/50 text-on-surface text-base transition-all duration-300 hover:border-brand-accent hover:text-brand-primary"
              style={{ fontFamily: "var(--font-body)" }}
            >
              <Phone size={16} className="text-brand-accent" />
              {BUSINESS.phone}
            </a>
          </motion.div>

          {/* Trust pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-wrap gap-3"
          >
            {TRUST_PILLS.map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface/60 border border-outline-variant/30 backdrop-blur-sm"
              >
                <Icon size={13} className="text-brand-accent" />
                <span
                  className="text-xs font-semibold text-on-surface-variant"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {text}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span
          className="text-xs tracking-widest uppercase text-on-surface-variant/50"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-outline to-transparent"
        />
      </motion.div>
    </section>
  );
}
