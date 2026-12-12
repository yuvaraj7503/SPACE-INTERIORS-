"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { MAIN_NAVIGATION, SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const isServiceRoute =
    pathname === "/services" ||
    pathname === "/residential-interiors" ||
    pathname === "/commercial-interiors" ||
    pathname === "/modular-kitchens" ||
    pathname === "/3d-visualization" ||
    pathname === "/exterior-design";

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[#222222]/10"
          : "bg-white/95 backdrop-blur-sm border-b border-[#222222]/5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo (Exact Approved Logo) */}
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3 group shrink-0 min-w-0"
            aria-label={`${SITE_CONFIG.name} Home`}
          >
            <div className="relative w-10 h-9 sm:w-14 sm:h-11 shrink-0 overflow-hidden">
              <Image
                src="/images/logo.png"
                alt="SPACE INTERIORS PRIVATE LIMITED Logo"
                fill
                sizes="56px"
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-display text-base sm:text-xl font-bold tracking-wider text-[#222222] leading-none truncate">
                SPACE INTERIORS
              </span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#C99A3B] font-semibold mt-1">
                Private Limited
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {MAIN_NAVIGATION.map((item) => {
              const active =
                item.href === "/services"
                  ? isServiceRoute
                  : pathname === item.href;

              if (item.children) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      aria-expanded={servicesOpen}
                      className={`flex items-center gap-1 text-sm font-medium tracking-wide transition-colors py-2 ${
                        active
                          ? "text-[#C99A3B]"
                          : "text-[#222222] hover:text-[#C99A3B]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          servicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.18 }}
                          className="absolute left-0 top-full pt-2 w-80"
                        >
                          <div className="bg-white border border-[#222222]/10 shadow-xl rounded-sm p-2">
                            {item.children.map((sub) => {
                              const subActive = pathname === sub.href;
                              return (
                                <Link
                                  key={sub.href}
                                  href={sub.href}
                                  className={`block px-3.5 py-2.5 rounded-sm transition-colors ${
                                    subActive
                                      ? "bg-[#F5F5F5] text-[#C99A3B]"
                                      : "hover:bg-[#F5F5F5] text-[#222222]"
                                  }`}
                                >
                                  <div className="text-sm font-semibold">
                                    {sub.label}
                                  </div>
                                  <div className="text-xs text-[#333333]/75 mt-0.5">
                                    {sub.description}
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium tracking-wide transition-colors py-2 gold-link ${
                    active
                      ? "text-[#C99A3B]"
                      : "text-[#222222] hover:text-[#C99A3B]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
              className="hidden xl:flex items-center gap-1.5 text-xs font-medium text-[#333333] hover:text-[#C99A3B] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#C99A3B]" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-widest bg-[#222222] text-white hover:bg-[#C99A3B] transition-colors duration-300 rounded-sm"
            >
              Free Consultation
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 text-[#222222] hover:text-[#C99A3B] transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-white border-t border-[#222222]/10 overflow-hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="px-4 py-5 space-y-2 max-h-[80vh] overflow-y-auto"
            >
              {MAIN_NAVIGATION.map((item) => {
                if (item.children) {
                  return (
                    <div key={item.label} className="border-b border-[#F5F5F5] pb-2">
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((p) => !p)}
                        className="w-full flex items-center justify-between py-2.5 text-base font-medium text-[#222222]"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            mobileServicesOpen ? "rotate-180 text-[#C99A3B]" : ""
                          }`}
                        />
                      </button>
                      {mobileServicesOpen && (
                        <div className="pl-4 space-y-1.5 pb-2">
                          {item.children.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              className={`block py-2 text-sm ${
                                pathname === sub.href
                                  ? "text-[#C99A3B] font-semibold"
                                  : "text-[#333333]"
                              }`}
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block py-2.5 text-base font-medium border-b border-[#F5F5F5] ${
                      pathname === item.href
                        ? "text-[#C99A3B]"
                        : "text-[#222222]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="pt-4 flex flex-col gap-3">
                <Link
                  href="/contact"
                  className="w-full text-center py-3 text-xs font-semibold uppercase tracking-widest bg-[#222222] text-white hover:bg-[#C99A3B] transition-colors rounded-sm"
                >
                  Book Free Consultation
                </Link>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center py-3 text-xs font-semibold uppercase tracking-widest border border-[#C99A3B] text-[#222222] hover:bg-[#C99A3B] hover:text-white transition-colors rounded-sm"
                >
                  WhatsApp Enquiry
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
