import Link from "next/link";
import { Phone, MapPin, Shield, Star } from "lucide-react";
import { BUSINESS, NAV_LINKS, SERVICES } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface-low border-t border-outline-variant/20">
      {/* Top bar */}
      <div
        className="h-1 w-full"
        style={{ background: "linear-gradient(90deg, #c9541e, #fdba49, #c9541e)" }}
      />

      <div className="max-w-[1280px] mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <span
                className="text-2xl font-bold text-on-surface block"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Super Service
              </span>
              <span
                className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-accent"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Roofing
              </span>
            </div>
            <p
              className="text-sm text-on-surface-variant leading-relaxed mb-5"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Family-owned roofing experts serving Central California with
              honesty, craft, and pride since 2019.
            </p>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={13}
                    className="text-brand-tertiary fill-brand-tertiary"
                  />
                ))}
              </div>
              <span className="text-xs text-on-surface-variant" style={{ fontFamily: "var(--font-body)" }}>
                5.0 · {BUSINESS.reviewCount} Reviews · Google
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-on-surface-variant" style={{ fontFamily: "var(--font-body)" }}>
              <Shield size={12} className="text-brand-accent shrink-0" />
              Licensed & Insured · Lic. {BUSINESS.license}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4
              className="text-sm font-semibold text-on-surface tracking-wide uppercase mb-5"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Services
            </h4>
            <ul className="space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/services#${s.id}`}
                    className="text-sm text-on-surface-variant hover:text-brand-primary transition-colors"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4
              className="text-sm font-semibold text-on-surface tracking-wide uppercase mb-5"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Company
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-on-surface-variant hover:text-brand-primary transition-colors"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-sm font-semibold text-on-surface tracking-wide uppercase mb-5"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={14} className="text-brand-accent mt-0.5 shrink-0" />
                <div>
                  <a
                    href={BUSINESS.phoneHref}
                    className="text-sm text-on-surface hover:text-brand-primary transition-colors font-semibold"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {BUSINESS.phone}
                  </a>
                  <p className="text-xs text-on-surface-variant mt-0.5" style={{ fontFamily: "var(--font-body)" }}>
                    24/7 Emergency Line
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-brand-accent mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-on-surface" style={{ fontFamily: "var(--font-body)" }}>
                    {BUSINESS.address}
                  </p>
                  <p className="text-xs text-on-surface-variant mt-0.5" style={{ fontFamily: "var(--font-body)" }}>
                    Serving 50-mile radius
                  </p>
                </div>
              </li>
              <li className="mt-5">
                <Link
                  href="/contact"
                  className="inline-block px-5 py-2.5 text-sm font-semibold rounded text-inverse-on-surface transition-all hover:opacity-90"
                  style={{
                    background: "linear-gradient(135deg, #c9541e, #fdba49)",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  Request Free Quote
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-outline-variant/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-on-surface-variant" style={{ fontFamily: "var(--font-body)" }}>
            © {year} {BUSINESS.name}. All rights reserved. Avenal, CA.
          </p>
          <div className="flex items-center gap-4">
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-xs text-on-surface-variant hover:text-on-surface transition-colors"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
