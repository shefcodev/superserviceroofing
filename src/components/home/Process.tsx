"use client";

import { motion } from "framer-motion";
import { FileText, HardHat, ShieldCheck } from "lucide-react";
import { PROCESS_STEPS } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";

const ICON_MAP: Record<string, React.ElementType> = {
  FileText,
  HardHat,
  ShieldCheck,
};

export default function Process() {
  return (
    <section className="py-24 bg-surface-low">
      <div className="max-w-[1280px] mx-auto px-6">
        <SectionHeader
          eyebrow="How We Work"
          title="Built on Integrity,
Finished to Last"
          subtitle="Three straightforward steps that keep our clients informed, our crews accountable, and your roof guaranteed."
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-10 left-1/6 right-1/6 h-px bg-gradient-to-r from-transparent via-outline-variant to-transparent" />

          {PROCESS_STEPS.map((step, i) => {
            const Icon = ICON_MAP[step.icon] || FileText;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="relative text-center"
              >
                {/* Step number */}
                <div className="relative inline-flex items-center justify-center mb-6">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center border border-outline-variant/30 bg-surface"
                    style={{
                      boxShadow: "0 0 30px rgba(201,84,30,0.12)",
                    }}
                  >
                    <Icon size={28} className="text-brand-accent" />
                  </div>
                  <span
                    className="absolute -top-2 -right-2 text-xs font-bold text-brand-tertiary border border-brand-tertiary/30 bg-surface rounded-full w-6 h-6 flex items-center justify-center"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {step.step}
                  </span>
                </div>

                <h3
                  className="text-xl font-semibold text-on-surface mb-3"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-sm text-on-surface-variant leading-relaxed"
                  style={{ fontFamily: "var(--font-body)", fontWeight: 300 }}
                >
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
