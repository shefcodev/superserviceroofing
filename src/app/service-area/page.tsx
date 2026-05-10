import type { Metadata } from "next";
import { MapPin, Phone, CheckCircle } from "lucide-react";
import { SERVICE_AREAS, BUSINESS } from "@/lib/data";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/ui/SectionHeader";
import CTABanner from "@/components/home/CTABanner";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Service Area",
  description:
    "Super Service Roofing serves Avenal, Visalia & surrounding Central California — Kings, Tulare, Fresno, and Kern Counties. See if we cover your city.",
};

export default function ServiceAreaPage() {
  const counties = Object.entries(SERVICE_AREAS);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1764344888525-fb04fc4244ad?auto=format&fit=crop&w=1920&q=80"
            alt="California residential neighborhood"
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
              Coverage Area
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-on-surface mb-5 leading-tight" style={{ fontFamily: "var(--font-display)" }}>
              Serving Central California{" "}
              <span className="italic" style={{ background: "linear-gradient(135deg, #c9541e, #fdba49)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Since 2019.
              </span>
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="text-lg text-on-surface-variant font-light max-w-xl mb-8" style={{ fontFamily: "var(--font-body)" }}>
              We cover a 50-mile radius from Avenal across four counties, bringing the
              same quality and personal service to every community we serve.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.3}>
            <div className="flex flex-wrap gap-3">
              {counties.map(([county]) => (
                <div key={county} className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-outline-variant/30">
                  <MapPin size={12} className="text-brand-accent" />
                  <span className="text-xs font-semibold text-on-surface-variant" style={{ fontFamily: "var(--font-body)" }}>
                    {county}
                  </span>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Counties Grid */}
      <section className="py-20 bg-surface-base">
        <div className="max-w-[1280px] mx-auto px-6">
          <SectionHeader
            eyebrow="Cities We Serve"
            title="Your Neighborhood Is Our Neighborhood"
            subtitle="From Bakersfield to Fresno, from Hanford to Porterville — if you're in the Central Valley, we've got you covered."
            centered
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
            {counties.map(([county, cities], i) => (
              <AnimatedSection key={county} delay={i * 0.1}>
                <div className="bg-surface rounded-lg p-6 border border-outline-variant/20 hover:border-brand-accent/30 transition-colors h-full">
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin size={16} className="text-brand-accent" />
                    <h3 className="text-base font-semibold text-on-surface" style={{ fontFamily: "var(--font-heading)" }}>
                      {county}
                    </h3>
                  </div>
                  <ul className="space-y-2">
                    {cities.map((city) => (
                      <li key={city} className="flex items-center gap-2">
                        <CheckCircle size={12} className="text-brand-accent/70 shrink-0" />
                        <span className="text-sm text-on-surface-variant" style={{ fontFamily: "var(--font-body)" }}>
                          {city}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Not sure section */}
      <section className="py-16 bg-surface-low">
        <div className="max-w-[1280px] mx-auto px-6">
          <AnimatedSection>
            <div className="text-center p-10 rounded-lg bg-surface border border-outline-variant/20">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-accent mb-3" style={{ fontFamily: "var(--font-body)" }}>
                Not Sure?
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-on-surface mb-3" style={{ fontFamily: "var(--font-heading)" }}>
                Not sure if we cover your area?
              </h2>
              <p className="text-base text-on-surface-variant mb-6 font-light max-w-md mx-auto" style={{ fontFamily: "var(--font-body)" }}>
                Give us a call — if we can&apos;t reach you, we&apos;ll tell you honestly
                and refer you to someone we trust.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 font-semibold rounded text-inverse-on-surface text-sm"
                  style={{ background: "linear-gradient(135deg, #c9541e, #fdba49)", fontFamily: "var(--font-body)" }}
                >
                  <Phone size={14} />
                  Call {BUSINESS.phone}
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 font-semibold rounded border border-outline-variant/50 text-on-surface text-sm hover:border-brand-accent hover:text-brand-primary transition-all"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  Send a Message
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
