"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Zap, Search, Home, RefreshCw, Wrench, Droplets } from "lucide-react";
import { SERVICES } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";

const ICON_MAP: Record<string, React.ElementType> = {
  Zap,
  Search,
  Home,
  RefreshCw,
  Wrench,
  Droplets,
};

export default function ServicesPreview() {
  return (
    <section className="py-24 bg-surface-base">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <SectionHeader
            eyebrow="What We Do"
            title="Every Roofing Need,
Handled With Precision"
            subtitle="From a single shingle to a complete overhaul — our family brings decades of combined expertise to every job in the Central Valley."
          />
          <AnimatedSection delay={0.3} direction="right">
            <Link
              href="/services"
              className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-accent transition-colors shrink-0"
              style={{ fontFamily: "var(--font-body)" }}
            >
              View All Services
              <ArrowRight size={14} />
            </Link>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.icon] || Home;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
              >
                <Link
                  href={`/services#${service.id}`}
                  className="group block bg-surface rounded-lg overflow-hidden border border-outline-variant/20 hover:border-brand-accent/40 transition-all duration-400 hover:shadow-[0_8px_30px_rgba(201,84,30,0.15)]"
                >
                  {/* Image */}
                  <div className="relative h-44 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
                    <div className="absolute top-3 left-3 p-2 rounded bg-surface/80 backdrop-blur-sm border border-outline-variant/30">
                      <Icon size={14} className="text-brand-accent" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <p
                      className="text-xs font-semibold tracking-[0.12em] uppercase text-brand-accent mb-1"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {service.subtitle}
                    </p>
                    <h3
                      className="text-lg font-semibold text-on-surface mb-2 group-hover:text-brand-primary transition-colors"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {service.title}
                    </h3>
                    <p
                      className="text-sm text-on-surface-variant leading-relaxed line-clamp-2"
                      style={{ fontFamily: "var(--font-body)", fontWeight: 300 }}
                    >
                      {service.description}
                    </p>
                    <div className="flex items-center gap-1 mt-4 text-xs font-semibold text-brand-accent group-hover:gap-2 transition-all" style={{ fontFamily: "var(--font-body)" }}>
                      Learn More <ArrowRight size={12} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <AnimatedSection delay={0.2} className="text-center mt-10 md:hidden">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3 font-semibold rounded border border-outline-variant/50 text-on-surface text-sm hover:border-brand-accent hover:text-brand-primary transition-all"
            style={{ fontFamily: "var(--font-body)" }}
          >
            View All Services
            <ArrowRight size={14} />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
