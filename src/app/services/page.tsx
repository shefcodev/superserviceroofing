import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, Zap, Search, Home, RefreshCw, Wrench, Droplets, ArrowRight, Phone } from "lucide-react";
import { SERVICES, BUSINESS, PROCESS_STEPS } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";
import CTABanner from "@/components/home/CTABanner";

export const metadata: Metadata = {
  title: "Roofing Services",
  description:
    "Emergency roofing, inspection, installation, replacement, repair, and gutters. Serving Central Valley, CA since 2019.",
};

const ICON_MAP: Record<string, React.ElementType> = {
  Zap, Search, Home, RefreshCw, Wrench, Droplets,
};

export default function ServicesPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=1920&q=80"
            alt="Roofer working on a residential roof"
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
              Our Services
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-on-surface mb-5 leading-tight max-w-2xl" style={{ fontFamily: "var(--font-display)" }}>
              Every Roofing Service You&apos;ll{" "}
              <span className="italic" style={{ background: "linear-gradient(135deg, #c9541e, #fdba49)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Ever Need.
              </span>
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="text-lg text-on-surface-variant font-light max-w-xl" style={{ fontFamily: "var(--font-body)" }}>
              From 24/7 emergency response to complete roof overhauls, we bring the same
              family-quality craftsmanship to every job in the Central Valley.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-surface-base">
        <div className="max-w-[1280px] mx-auto px-6 space-y-24">
          {SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.icon] || Home;
            const isEven = i % 2 === 0;
            return (
              <div
                key={service.id}
                id={service.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  !isEven ? "lg:flex lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <AnimatedSection direction={isEven ? "left" : "right"}>
                  <div className="relative h-72 md:h-96 rounded-lg overflow-hidden border border-outline-variant/20 group">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface/40 to-transparent" />
                    <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-surface/80 backdrop-blur-sm rounded border border-outline-variant/30">
                      <Icon size={14} className="text-brand-accent" />
                      <span className="text-xs font-semibold text-on-surface-variant" style={{ fontFamily: "var(--font-body)" }}>
                        {service.subtitle}
                      </span>
                    </div>
                  </div>
                </AnimatedSection>

                {/* Content */}
                <div className={isEven ? "" : "lg:pr-8"}>
                  <AnimatedSection delay={0.15}>
                    <p className="text-xs font-semibold tracking-[0.15em] uppercase text-brand-accent mb-2" style={{ fontFamily: "var(--font-body)" }}>
                      {service.subtitle}
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold text-on-surface mb-4 leading-tight" style={{ fontFamily: "var(--font-heading)" }}>
                      {service.title}
                    </h2>
                    <p className="text-base text-on-surface-variant leading-relaxed mb-6 font-light" style={{ fontFamily: "var(--font-body)" }}>
                      {service.description}
                    </p>
                  </AnimatedSection>

                  <ul className="space-y-3 mb-8">
                    {service.features.map((feat, fi) => (
                      <AnimatedSection key={feat} delay={0.2 + fi * 0.07}>
                        <li className="flex items-center gap-3">
                          <CheckCircle size={15} className="text-brand-accent shrink-0" />
                          <span className="text-sm text-on-surface-variant" style={{ fontFamily: "var(--font-body)" }}>
                            {feat}
                          </span>
                        </li>
                      </AnimatedSection>
                    ))}
                  </ul>

                  <AnimatedSection delay={0.45}>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-6 py-3 font-semibold rounded text-inverse-on-surface text-sm transition-all hover:opacity-90 hover:shadow-[0_0_20px_rgba(201,84,30,0.35)]"
                      style={{ background: "linear-gradient(135deg, #c9541e, #fdba49)", fontFamily: "var(--font-body)" }}
                    >
                      Request a Quote <ArrowRight size={14} />
                    </Link>
                  </AnimatedSection>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-surface-low">
        <div className="max-w-[1280px] mx-auto px-6">
          <SectionHeader
            eyebrow="Our Process"
            title="What to Expect"
            subtitle="Every project follows the same three-step approach — transparent, professional, and built to last."
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
            {PROCESS_STEPS.map((step, i) => (
              <AnimatedSection key={step.step} delay={i * 0.12}>
                <div className="text-center p-6 rounded-lg bg-surface border border-outline-variant/20">
                  <span className="text-4xl font-bold text-brand-accent/20 block mb-3" style={{ fontFamily: "var(--font-display)" }}>
                    {step.step}
                  </span>
                  <h3 className="text-lg font-semibold text-on-surface mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                    {step.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed" style={{ fontFamily: "var(--font-body)", fontWeight: 300 }}>
                    {step.description}
                  </p>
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
