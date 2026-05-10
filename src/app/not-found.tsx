import Link from "next/link";
import { Home, Phone, ArrowRight } from "lucide-react";
import { BUSINESS } from "@/lib/data";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-surface-base px-6">
      <div className="text-center max-w-lg">
        <p
          className="text-[120px] font-bold leading-none mb-0"
          style={{
            fontFamily: "var(--font-display)",
            background: "linear-gradient(135deg, #c9541e22 0%, #fdba4922 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          404
        </p>
        <h1
          className="text-3xl font-bold text-on-surface mb-3 -mt-4"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Page Not Found
        </h1>
        <p
          className="text-base text-on-surface-variant mb-8 font-light"
          style={{ fontFamily: "var(--font-body)" }}
        >
          This page went missing like a shingle in a windstorm. Let us help you
          find what you&apos;re looking for.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 font-semibold rounded text-inverse-on-surface text-sm"
            style={{
              background: "linear-gradient(135deg, #c9541e, #fdba49)",
              fontFamily: "var(--font-body)",
            }}
          >
            <Home size={14} />
            Back to Home
          </Link>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 font-semibold rounded border border-outline-variant/50 text-on-surface text-sm hover:border-brand-accent hover:text-brand-primary transition-all"
            style={{ fontFamily: "var(--font-body)" }}
          >
            <Phone size={14} className="text-brand-accent" />
            {BUSINESS.phone}
          </a>
        </div>
        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          {["Services", "About", "Contact", "Reviews"].map((page) => (
            <Link
              key={page}
              href={`/${page.toLowerCase()}`}
              className="flex items-center gap-1 text-sm text-on-surface-variant hover:text-brand-primary transition-colors"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {page} <ArrowRight size={12} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
