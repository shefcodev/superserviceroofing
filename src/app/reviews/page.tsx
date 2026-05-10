import type { Metadata } from "next";
import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS, BUSINESS } from "@/lib/data";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/ui/SectionHeader";
import CTABanner from "@/components/home/CTABanner";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description: `${BUSINESS.reviewCount} verified 5-star reviews. See what Central Valley homeowners say about Super Service Roofing.`,
};

export default function ReviewsPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
            alt="Happy homeowners in front of their newly roofed home"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-base via-surface-base/88 to-surface-base/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-base via-transparent to-surface-base/30" />
        </div>
        <div className="relative z-10 max-w-[1280px] mx-auto px-6">
          <AnimatedSection>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-accent mb-3" style={{ fontFamily: "var(--font-body)" }}>
              What Clients Say
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-on-surface mb-5 leading-tight" style={{ fontFamily: "var(--font-display)" }}>
              {BUSINESS.reviewCount} Reviews.{" "}
              <span className="italic" style={{ background: "linear-gradient(135deg, #c9541e, #fdba49)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                All Five Stars.
              </span>
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="text-brand-tertiary fill-brand-tertiary" />
                ))}
              </div>
              <span className="text-xl font-bold text-on-surface" style={{ fontFamily: "var(--font-heading)" }}>
                {BUSINESS.rating}.0
              </span>
              <span className="text-sm text-on-surface-variant" style={{ fontFamily: "var(--font-body)" }}>
                · {BUSINESS.reviewCount} verified reviews · Google & HomeAdvisor
              </span>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20 bg-surface-base">
        <div className="max-w-[1280px] mx-auto px-6">
          {/* Rating summary bar */}
          <AnimatedSection>
            <div className="flex flex-wrap items-center gap-6 p-6 rounded-lg bg-surface border border-outline-variant/20 mb-14">
              <div className="text-center">
                <p className="text-5xl font-bold text-brand-primary" style={{ fontFamily: "var(--font-heading)" }}>
                  {BUSINESS.rating}.0
                </p>
                <div className="flex gap-0.5 mt-1 justify-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className="text-brand-tertiary fill-brand-tertiary" />
                  ))}
                </div>
                <p className="text-xs text-on-surface-variant mt-1" style={{ fontFamily: "var(--font-body)" }}>
                  {BUSINESS.reviewCount} reviews
                </p>
              </div>
              <div className="flex-1 min-w-[200px] space-y-2">
                {[5, 4, 3, 2, 1].map((stars) => (
                  <div key={stars} className="flex items-center gap-3">
                    <span className="text-xs text-on-surface-variant w-4 text-right" style={{ fontFamily: "var(--font-body)" }}>
                      {stars}
                    </span>
                    <Star size={10} className="text-brand-tertiary fill-brand-tertiary shrink-0" />
                    <div className="flex-1 h-1.5 bg-surface-high rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: stars === 5 ? "100%" : "0%",
                          background: "linear-gradient(90deg, #c9541e, #fdba49)",
                        }}
                      />
                    </div>
                    <span className="text-xs text-on-surface-variant w-6" style={{ fontFamily: "var(--font-body)" }}>
                      {stars === 5 ? BUSINESS.reviewCount : 0}
                    </span>
                  </div>
                ))}
              </div>
              <div className="text-sm text-on-surface-variant max-w-xs" style={{ fontFamily: "var(--font-body)", fontWeight: 300 }}>
                Every review is 5 stars. Not one complaint. That&apos;s not luck — that&apos;s the Super Service standard.
              </div>
            </div>
          </AnimatedSection>

          {/* Reviews grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <AnimatedSection key={t.id} delay={(i % 3) * 0.1}>
                <div className="h-full bg-surface rounded-lg p-6 border border-outline-variant/20 hover:border-outline-variant/40 transition-colors flex flex-col">
                  <Quote size={22} className="text-brand-accent/25 mb-4" />
                  <blockquote
                    className="text-base text-on-surface leading-relaxed flex-1 mb-5"
                    style={{ fontFamily: "var(--font-quote)" }}
                  >
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <div className="border-t border-outline-variant/20 pt-4">
                    <div className="flex gap-0.5 mb-2">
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
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
