import AnimatedSection from "./AnimatedSection";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  centered = false,
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={centered ? "text-center" : ""}>
      {eyebrow && (
        <AnimatedSection delay={0}>
          <p
            className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-accent mb-3"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {eyebrow}
          </p>
        </AnimatedSection>
      )}
      <AnimatedSection delay={0.1}>
        <h2
          className={`text-3xl md:text-4xl lg:text-[2.6rem] font-bold leading-tight mb-4 ${
            light ? "text-surface-base" : "text-on-surface"
          }`}
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {title}
        </h2>
      </AnimatedSection>
      {subtitle && (
        <AnimatedSection delay={0.2}>
          <p
            className={`text-base md:text-lg leading-relaxed max-w-2xl ${
              centered ? "mx-auto" : ""
            } ${light ? "text-surface-high" : "text-on-surface-variant"}`}
            style={{ fontFamily: "var(--font-body)", fontWeight: 300 }}
          >
            {subtitle}
          </p>
        </AnimatedSection>
      )}
    </div>
  );
}
