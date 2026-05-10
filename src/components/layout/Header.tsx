"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X, ChevronRight } from "lucide-react";
import { NAV_LINKS, BUSINESS } from "@/lib/data";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-surface-base/95 backdrop-blur-md border-b border-outline-variant/30 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group">
            <span
              className="text-xl font-bold tracking-tight text-on-surface group-hover:text-brand-primary transition-colors"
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
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.filter((l) => l.label !== "Home").map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors ${
                    active
                      ? "text-brand-primary"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-3 right-3 h-px bg-brand-accent"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={BUSINESS.phoneHref}
              className="flex items-center gap-2 text-sm font-semibold text-on-surface-variant hover:text-brand-primary transition-colors"
              style={{ fontFamily: "var(--font-body)" }}
            >
              <Phone size={14} className="text-brand-accent" />
              {BUSINESS.phone}
            </a>
            <Link
              href="/contact"
              className="px-5 py-2.5 text-sm font-semibold rounded text-inverse-on-surface transition-all duration-300 hover:opacity-90 hover:shadow-[0_0_20px_rgba(201,84,30,0.4)]"
              style={{
                background: "linear-gradient(135deg, #c9541e, #fdba49)",
                fontFamily: "var(--font-body)",
              }}
            >
              Free Quote
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden p-2 text-on-surface-variant hover:text-on-surface transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="fixed inset-0 z-40 bg-surface-base flex flex-col pt-24 pb-10 px-6 overflow-y-auto"
          >
            <nav className="flex flex-col gap-1 flex-1">
              {NAV_LINKS.map((link, i) => {
                const active = pathname === link.href;
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <Link
                      href={link.href}
                      className={`flex items-center justify-between py-4 border-b border-outline-variant/20 text-lg font-medium transition-colors ${
                        active ? "text-brand-primary" : "text-on-surface-variant hover:text-on-surface"
                      }`}
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {link.label}
                      <ChevronRight size={16} className="text-outline" />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center justify-center gap-2 py-4 border border-outline-variant/40 rounded text-on-surface font-semibold hover:border-brand-accent transition-colors"
              >
                <Phone size={16} className="text-brand-accent" />
                {BUSINESS.phone}
              </a>
              <Link
                href="/contact"
                className="py-4 text-center font-semibold rounded text-inverse-on-surface"
                style={{ background: "linear-gradient(135deg, #c9541e, #fdba49)" }}
              >
                Get a Free Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
