import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ArrowRight, Heart, Users, MapPin, Award } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/ui/SectionHeader";
import CTABanner from "@/components/home/CTABanner";
import { BUSINESS } from "@/lib/data";

export const metadata: Metadata = {
  title: "About George",
  description:
    "Meet George, the founder of Super Service Roofing. A family business built on honesty, craftsmanship, and community in Avenal, CA.",
};

const MILESTONES = [
  {
    year: "2019",
    title: "Founded",
    description: "George legally registered Super Service Roofing with a vision to bring honest, family-quality service to the Central Valley.",
  },
  {
    year: "2021",
    title: "Expanded to 4 Counties",
    description: "Growing demand extended service coverage across Kings, Tulare, Fresno, and Kern counties.",
  },
  {
    year: "2023",
    title: "22 Five-Star Reviews",
    description: "Reached a perfect 5.0 Google rating — every single review a five-star. Zero complaints.",
  },
  {
    year: "2024",
    title: "24/7 Emergency Service",
    description: "Launched round-the-clock emergency response to serve homeowners during storm season.",
  },
];

const VALUES = [
  { icon: Heart, title: "Honesty First", description: "Transparent assessments and fair pricing. We tell you what your roof needs — not what pads our bill." },
  { icon: Users, title: "Family Accountability", description: "Family members oversee every project directly. You get personal access to the decision-makers." },
  { icon: MapPin, title: "Community Rooted", description: "We live where we work. Your neighbors are our neighbors. Your homes are part of our community." },
  { icon: Award, title: "Craft over Speed", description: "We don't rush. Every nail, every shingle, every seal receives the attention it deserves." },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1755168648692-ef8937b7e63e?auto=format&fit=crop&w=1920&q=80"
            alt="Super Service Roofing crew on a residential roof"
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
              Our Story
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-on-surface mb-5 leading-tight max-w-2xl" style={{ fontFamily: "var(--font-display)" }}>
              Meet George.
              <br />
              <span className="italic" style={{ background: "linear-gradient(135deg, #c9541e, #fdba49)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Your Roofer.
              </span>
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Main Story */}
      <section className="py-20 bg-surface-base">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <AnimatedSection direction="left">
              <div className="relative">
                <div className="h-[540px] rounded-lg overflow-hidden border border-outline-variant/20">
                  <Image
                    src="https://images.unsplash.com/photo-1755168648692-ef8937b7e63e?auto=format&fit=crop&w=900&q=80"
                    alt="Super Service Roofing crew working on a residential roof"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface/50 to-transparent" />
                </div>
                <div className="absolute -bottom-5 -left-5 bg-surface-high rounded-lg p-4 border border-outline-variant/30">
                  <p className="text-2xl font-bold text-brand-primary" style={{ fontFamily: "var(--font-heading)" }}>
                    Since {BUSINESS.founded}
                  </p>
                  <p className="text-xs text-on-surface-variant" style={{ fontFamily: "var(--font-body)" }}>Serving Central Valley</p>
                </div>
              </div>
            </AnimatedSection>

            <div>
              <AnimatedSection delay={0.15}>
                <h2 className="text-3xl md:text-4xl font-bold text-on-surface mb-5 leading-tight" style={{ fontFamily: "var(--font-heading)" }}>
                  Industrial Craft Meets Personal Trust
                </h2>
                <p className="text-base text-on-surface-variant leading-relaxed mb-4 font-light" style={{ fontFamily: "var(--font-body)" }}>
                  George started Super Service Roofing with one belief: that homeowners
                  in the Central Valley deserved a roofer who would treat their home the
                  way he would treat his own family&apos;s.
                </p>
                <p className="text-base text-on-surface-variant leading-relaxed mb-4 font-light" style={{ fontFamily: "var(--font-body)" }}>
                  Working alongside his father, he learned that roofing is never just about
                  shingles and flashing — it&apos;s about protecting everything a family
                  holds precious. That lesson shapes every project Super Service takes on.
                </p>
                <p className="text-base text-on-surface-variant leading-relaxed mb-8 font-light" style={{ fontFamily: "var(--font-body)" }}>
                  No corporate office. No anonymous crews. When you call Super Service,
                  you get George — the owner, on the job, personally accountable for the
                  quality of every nail driven.
                </p>
              </AnimatedSection>

              <blockquote className="border-l-2 border-brand-accent pl-5 mb-8">
                <AnimatedSection delay={0.3}>
                  <p className="text-lg text-on-surface italic leading-relaxed" style={{ fontFamily: "var(--font-quote)" }}>
                    &ldquo;Seeing George and his father working together reminded me of how
                    business used to operate — with genuine handshakes and pride in the work.&rdquo;
                  </p>
                  <p className="text-sm text-on-surface-variant mt-2" style={{ fontFamily: "var(--font-body)" }}>
                    — David S., Homeowner
                  </p>
                </AnimatedSection>
              </blockquote>

              <AnimatedSection delay={0.4}>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 font-semibold rounded text-inverse-on-surface text-sm"
                  style={{ background: "linear-gradient(135deg, #c9541e, #fdba49)", fontFamily: "var(--font-body)" }}
                >
                  Work With George <ArrowRight size={14} />
                </Link>
              </AnimatedSection>
            </div>
          </div>

          {/* Values */}
          <SectionHeader
            eyebrow="Core Values"
            title="The Principles We Build On"
            centered
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {VALUES.map((val, i) => (
              <AnimatedSection key={val.title} delay={i * 0.1}>
                <div className="p-6 bg-surface rounded-lg border border-outline-variant/20 hover:border-brand-accent/30 transition-colors">
                  <val.icon size={22} className="text-brand-accent mb-4" />
                  <h3 className="text-base font-semibold text-on-surface mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                    {val.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed" style={{ fontFamily: "var(--font-body)", fontWeight: 300 }}>
                    {val.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-surface-low">
        <div className="max-w-[1280px] mx-auto px-6">
          <SectionHeader
            eyebrow="Milestones"
            title="How We Got Here"
            centered
          />
          <div className="relative mt-14 max-w-2xl mx-auto">
            <div className="absolute left-5 top-0 bottom-0 w-px bg-outline-variant/30" />
            {MILESTONES.map((m, i) => (
              <AnimatedSection key={m.year} delay={i * 0.12}>
                <div className="relative flex gap-8 mb-10">
                  <div className="relative shrink-0">
                    <div className="w-10 h-10 rounded-full bg-surface border border-outline-variant/40 flex items-center justify-center relative z-10">
                      <CheckCircle size={16} className="text-brand-accent" />
                    </div>
                  </div>
                  <div className="pb-2">
                    <p className="text-xs font-bold tracking-widest text-brand-accent uppercase mb-1" style={{ fontFamily: "var(--font-body)" }}>
                      {m.year}
                    </p>
                    <h3 className="text-lg font-semibold text-on-surface mb-1" style={{ fontFamily: "var(--font-heading)" }}>
                      {m.title}
                    </h3>
                    <p className="text-sm text-on-surface-variant" style={{ fontFamily: "var(--font-body)", fontWeight: 300 }}>
                      {m.description}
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
