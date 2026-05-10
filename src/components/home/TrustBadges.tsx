"use client";

import { motion } from "framer-motion";
import { Star, MessageSquare, MapPin, Clock } from "lucide-react";
import { TRUST_STATS } from "@/lib/data";

const ICON_MAP: Record<string, React.ElementType> = {
  Star,
  MessageSquare,
  MapPin,
  Clock,
};

export default function TrustBadges() {
  return (
    <section className="bg-surface-low border-y border-outline-variant/20 py-8">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-outline-variant/20">
          {TRUST_STATS.map((stat, i) => {
            const Icon = ICON_MAP[stat.icon] || Star;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex flex-col items-center gap-1.5 py-4 px-6"
              >
                <Icon size={16} className="text-brand-accent mb-1" />
                <span
                  className="text-2xl font-bold text-on-surface"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {stat.value}
                </span>
                <span
                  className="text-xs text-on-surface-variant text-center"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {stat.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
