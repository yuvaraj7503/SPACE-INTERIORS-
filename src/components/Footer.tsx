import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  ArrowUpRight,
} from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#222222] text-white border-t border-[#C99A3B]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3 mb-5">
              <div className="relative w-14 h-11 bg-white rounded-sm p-1 shrink-0">
                <Image
                  src="/images/logo.png"
                  alt="SPACE INTERIORS PRIVATE LIMITED Logo"
                  fill
                  sizes="56px"
                  className="object-contain p-0.5"
                />
              </div>
              <div>
                <div className="font-display text-lg font-bold tracking-wider text-white">
                  SPACE INTERIORS
                </div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#C99A3B] font-semibold">
                  Private Limited
                </div>
              </div>
            </Link>
            <p className="text-sm text-[#C99A3B] font-medium mb-3">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm text-white/75 leading-relaxed mb-6">
              Premier residential, commercial, modular kitchen, 3D
              visualization, and exterior design studio delivering timeless
              spaces across Tamil Nadu.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-sm bg-[#333333] flex items-center justify-center text-white/80 hover:bg-[#C99A3B] hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-sm bg-[#333333] flex items-center justify-center text-white/80 hover:bg-[#C99A3B] hover:text-white transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-sm bg-[#333333] flex items-center justify-center text-white/80 hover:bg-[#C99A3B] hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-sm bg-[#333333] flex items-center justify-center text-white/80 hover:bg-[#C99A3B] hover:text-white transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#C99A3B] font-semibold mb-5">
              Company
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li>
                <Link href="/" className="hover:text-[#C99A3B] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#C99A3B] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-[#C99A3B] transition-colors"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="hover:text-[#C99A3B] transition-colors"
                >
                  Our Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="hover:text-[#C99A3B] transition-colors"
                >
                  Design Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#C99A3B] transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Specialized Services */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#C99A3B] font-semibold mb-5">
              Specializations
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li>
                <Link
                  href="/residential-interiors"
                  className="hover:text-[#C99A3B] transition-colors"
                >
                  Residential Interiors
                </Link>
              </li>
              <li>
                <Link
                  href="/commercial-interiors"
                  className="hover:text-[#C99A3B] transition-colors"
                >
                  Commercial Interiors
                </Link>
              </li>
              <li>
                <Link
                  href="/modular-kitchens"
                  className="hover:text-[#C99A3B] transition-colors"
                >
                  Modular Kitchens
                </Link>
              </li>
              <li>
                <Link
                  href="/3d-visualization"
                  className="hover:text-[#C99A3B] transition-colors"
                >
                  3D Visualization
                </Link>
              </li>
              <li>
                <Link
                  href="/exterior-design"
                  className="hover:text-[#C99A3B] transition-colors"
                >
                  Exterior Design
                </Link>
              </li>
              <li className="pt-2">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#C99A3B] hover:text-white transition-colors font-medium"
                >
                  <span>WhatsApp Consultation</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Offices */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#C99A3B] font-semibold mb-5">
              Studios & Contact
            </h3>
            <ul className="space-y-4 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C99A3B] shrink-0 mt-1" />
                <div>
                  <span className="block text-white font-medium">
                    Chennai Studio (HQ)
                  </span>
                  <span className="text-xs text-white/70">
                    {SITE_CONFIG.address.street}, {SITE_CONFIG.address.city} -{" "}
                    {SITE_CONFIG.address.postalCode}
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C99A3B] shrink-0 mt-1" />
                <div>
                  <span className="block text-white font-medium">
                    Dharmapuri Branch
                  </span>
                  <span className="text-xs text-white/70">
                    {SITE_CONFIG.branchOffice.street},{" "}
                    {SITE_CONFIG.branchOffice.city} -{" "}
                    {SITE_CONFIG.branchOffice.postalCode}
                  </span>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C99A3B] shrink-0" />
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="hover:text-[#C99A3B] transition-colors"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C99A3B] shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-[#C99A3B] transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#C99A3B] shrink-0" />
                <span className="text-xs text-white/70">{SITE_CONFIG.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Locations Bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-xs text-white/60 leading-relaxed">
            <span className="text-[#C99A3B] font-semibold uppercase tracking-wider mr-2">
              Serving Across Tamil Nadu:
            </span>
            {SITE_CONFIG.serviceLocations.join(" • ")} &amp; Surrounding
            Districts
          </p>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {currentYear} {SITE_CONFIG.name}. All Rights Reserved.
          </p>
          <p>Designing Spaces. Creating Experiences.</p>
        </div>
      </div>
    </footer>
  );
}
