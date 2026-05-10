import type { Metadata } from "next";
import Image from "next/image";
import { Phone, MapPin, Clock, Shield } from "lucide-react";
import { BUSINESS } from "@/lib/data";
import AnimatedSection from "@/components/ui/AnimatedSection";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Free Quote",
  description:
    "Request a free roofing estimate from Super Service Roofing. Serving Avenal, Visalia & Central Valley. No pressure, honest advice.",
};

const CONTACT_CARDS = [
  {
    icon: Phone,
    title: "Call or Text",
    value: BUSINESS.phone,
    sub: "24/7 Emergency Line",
    href: BUSINESS.phoneHref,
  },
  {
    icon: Clock,
    title: "Response Time",
    value: "24–48 hrs",
    sub: "For quote requests",
    href: null,
  },
  {
    icon: MapPin,
    title: "Service Area",
    value: "Central Valley, CA",
    sub: "50-mile radius from Avenal",
    href: "/service-area",
  },
  {
    icon: Shield,
    title: "Licensed & Insured",
    value: `Lic. ${BUSINESS.license}`,
    sub: "Fully bonded and insured",
    href: null,
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1681049400158-0ff6249ac315?auto=format&fit=crop&w=1920&q=80"
            alt="Roofing crew on a residential rooftop"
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
              Free Estimates
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-on-surface mb-5 leading-tight max-w-2xl" style={{ fontFamily: "var(--font-display)" }}>
              Let&apos;s Talk About{" "}
              <span className="italic" style={{ background: "linear-gradient(135deg, #c9541e, #fdba49)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Your Roof.
              </span>
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="text-lg text-on-surface-variant font-light max-w-lg" style={{ fontFamily: "var(--font-body)" }}>
              Honest advice with no sales pressure. We&apos;ll inspect your roof and tell
              you exactly what it needs — nothing more.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-12 bg-surface-base border-b border-outline-variant/10">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CONTACT_CARDS.map((card, i) => (
              <AnimatedSection key={card.title} delay={i * 0.08}>
                <div className="p-5 rounded-lg bg-surface border border-outline-variant/20 hover:border-brand-accent/30 transition-colors">
                  <card.icon size={18} className="text-brand-accent mb-3" />
                  <p className="text-xs font-semibold text-on-surface-variant mb-1 tracking-wide" style={{ fontFamily: "var(--font-body)" }}>
                    {card.title}
                  </p>
                  {card.href ? (
                    <a
                      href={card.href}
                      className="text-base font-bold text-on-surface hover:text-brand-primary transition-colors block"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {card.value}
                    </a>
                  ) : (
                    <p className="text-base font-bold text-on-surface" style={{ fontFamily: "var(--font-heading)" }}>
                      {card.value}
                    </p>
                  )}
                  <p className="text-xs text-on-surface-variant mt-0.5" style={{ fontFamily: "var(--font-body)" }}>
                    {card.sub}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 bg-surface-base">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-14">
            {/* Left: Context */}
            <div className="lg:col-span-2">
              <AnimatedSection delay={0.1}>
                <h2 className="text-2xl md:text-3xl font-bold text-on-surface mb-5" style={{ fontFamily: "var(--font-heading)" }}>
                  Request Your Free Quote
                </h2>
                <p className="text-base text-on-surface-variant leading-relaxed font-light mb-8" style={{ fontFamily: "var(--font-body)" }}>
                  Fill out the form and we&apos;ll contact you within 24–48 hours to
                  schedule a free on-site inspection. No commitment required.
                </p>
              </AnimatedSection>

              <AnimatedSection delay={0.2}>
                <div className="p-5 rounded-lg bg-surface border border-outline-variant/20 mb-5">
                  <p className="text-sm font-semibold text-on-surface mb-1" style={{ fontFamily: "var(--font-heading)" }}>
                    48-Hour Guarantee
                  </p>
                  <p className="text-sm text-on-surface-variant font-light" style={{ fontFamily: "var(--font-body)" }}>
                    We guarantee an on-site response within 48 hours of your request, or
                    we&apos;ll apply a $50 credit to your final invoice.
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.25}>
                <div className="p-5 rounded-lg bg-surface border border-outline-variant/20">
                  <blockquote className="text-sm text-on-surface italic leading-relaxed" style={{ fontFamily: "var(--font-quote)" }}>
                    &ldquo;From the first phone call to the final inspection, they were great
                    communicators. I always knew what was happening.&rdquo;
                  </blockquote>
                  <p className="text-xs text-on-surface-variant mt-3" style={{ fontFamily: "var(--font-body)" }}>
                    — Linda Wu, Homeowner
                  </p>
                </div>
              </AnimatedSection>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-3">
              <AnimatedSection delay={0.15} direction="right">
                <div className="bg-surface rounded-lg p-6 md:p-8 border border-outline-variant/20">
                  <ContactForm />
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
