"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

const VALUES = [
  "Honesty over upsells — always",
  "Family accountability on every job",
  "Licensed, insured, and locally rooted",
  "48-hour on-site inspection guarantee",
];

export default function AboutPreview() {
  return (
    <section className="py-24 bg-surface">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <AnimatedSection direction="left">
            <div className="relative">
              <div className="relative h-[500px] rounded-lg overflow-hidden border border-outline-variant/20">
                <Image
                  src="https://images.unsplash.com/photo-1755168648692-ef8937b7e63e?auto=format&fit=crop&w=900&q=80"
                  alt="Super Service Roofing crew working on a residential roof"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface/60 to-transparent" />
              </div>
              {/* Floating stat card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="absolute -bottom-6 -right-6 bg-surface-high rounded-lg p-5 border border-outline-variant/30 shadow-xl"
              >
                <p className="text-3xl font-bold text-brand-primary mb-1" style={{ fontFamily: "var(--font-heading)" }}>
                  5.0★
                </p>
                <p className="text-xs text-on-surface-variant" style={{ fontFamily: "var(--font-body)" }}>
                  Google Rating
                </p>
                <p className="text-xs font-semibold text-brand-accent mt-0.5" style={{ fontFamily: "var(--font-body)" }}>
                  TOP RATED ON GOOGLE
                </p>
              </motion.div>
            </div>
          </AnimatedSection>

          {/* Text side */}
          <div>
            <AnimatedSection delay={0.1}>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-accent mb-3" style={{ fontFamily: "var(--font-body)" }}>
                Our Story
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <h2 className="text-3xl md:text-4xl font-bold text-on-surface mb-5 leading-tight" style={{ fontFamily: "var(--font-heading)" }}>
                A Family Business Built on the Way Things Should Be Done
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <p className="text-base text-on-surface-variant leading-relaxed mb-4 font-light" style={{ fontFamily: "var(--font-body)" }}>
                George founded Super Service Roofing in 2019 with one mission: merge
                industrial-grade structural quality with neighborhood-level personal
                attention. He works alongside his father — the kind of partnership
                that reminds customers how business used to feel.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.35}>
              <p className="text-base text-on-surface-variant leading-relaxed mb-8 font-light" style={{ fontFamily: "var(--font-body)" }}>
                &ldquo;Seeing George and his father working together reminded me of how
                business used to operate — with genuine handshakes and pride in the
                work.&rdquo; — David S., homeowner
              </p>
            </AnimatedSection>

            <ul className="space-y-3 mb-8">
              {VALUES.map((val, i) => (
                <AnimatedSection key={val} delay={0.4 + i * 0.07}>
                  <li className="flex items-center gap-3">
                    <CheckCircle size={16} className="text-brand-accent shrink-0" />
                    <span className="text-sm text-on-surface-variant" style={{ fontFamily: "var(--font-body)" }}>
                      {val}
                    </span>
                  </li>
                </AnimatedSection>
              ))}
            </ul>

            <AnimatedSection delay={0.65}>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-accent transition-colors"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Meet the Team <ArrowRight size={14} />
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
