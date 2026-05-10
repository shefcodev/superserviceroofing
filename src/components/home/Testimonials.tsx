"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS, BUSINESS } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import Link from "next/link";

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const featured = TESTIMONIALS.slice(0, 3);

  return (
    <section className="py-24 bg-surface-base overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <SectionHeader
            eyebrow="Customer Reviews"
            title={`${BUSINESS.reviewCount} Homeowners.
Zero Complaints.`}
            subtitle={`${BUSINESS.rating} stars across every Google review. Here's what our neighbors say.`}
          />
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} className="text-brand-tertiary fill-brand-tertiary" />
            ))}
            <span className="ml-2 text-sm font-semibold text-on-surface" style={{ fontFamily: "var(--font-body)" }}>
              5.0 on Google
            </span>
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {featured.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              className="bg-surface rounded-lg p-6 border border-outline-variant/20 hover:border-outline-variant/40 transition-colors relative"
            >
              <Quote size={24} className="text-brand-accent/30 mb-4" />
              <blockquote
                className="text-base text-on-surface leading-relaxed mb-5"
                style={{ fontFamily: "var(--font-quote)" }}
              >
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="border-t border-outline-variant/20 pt-4">
                <div className="flex items-center gap-1 mb-1">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} size={11} className="text-brand-tertiary fill-brand-tertiary" />
                  ))}
                </div>
                <p className="text-sm font-semibold text-on-surface" style={{ fontFamily: "var(--font-body)" }}>
                  {t.name}
                </p>
                <p className="text-xs text-on-surface-variant" style={{ fontFamily: "var(--font-body)" }}>
                  {t.role} · via {t.source}
                </p>
                <p className="text-xs text-brand-accent mt-1" style={{ fontFamily: "var(--font-body)" }}>
                  {t.service}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/reviews"
            className="inline-flex items-center gap-2 px-6 py-3 font-semibold rounded border border-outline-variant/50 text-on-surface text-sm hover:border-brand-accent hover:text-brand-primary transition-all"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Read All {BUSINESS.reviewCount} Reviews
            <ChevronRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
