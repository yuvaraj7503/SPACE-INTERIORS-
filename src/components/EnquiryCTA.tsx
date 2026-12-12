import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { FadeIn } from "./MotionPrimitives";
import { getWhatsAppUrl } from "@/lib/site-config";

interface EnquiryCTAProps {
  title?: string;
  description?: string;
  whatsappMessage?: string;
}

export function EnquiryCTA({
  title = "Ready to Transform Your Space in Tamil Nadu?",
  description = "Schedule a complimentary design consultation with SPACE INTERIORS PRIVATE LIMITED. Receive a tailored layout concept, 3D mood direction, and transparent project estimate.",
  whatsappMessage,
}: EnquiryCTAProps) {
  return (
    <section className="bg-[#222222] text-white py-16 sm:py-20 border-t border-[#C99A3B]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C99A3B] font-semibold mb-3">
              Start Your Project
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white leading-tight mb-4">
              {title}
            </h2>
            <p className="text-white/80 text-base leading-relaxed">
              {description}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#C99A3B] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#D8B15E] transition-colors rounded-sm"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={getWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-white/30 text-white text-xs font-semibold uppercase tracking-widest hover:border-[#C99A3B] hover:text-[#C99A3B] transition-colors rounded-sm"
            >
              <MessageCircle className="w-4 h-4 text-[#C99A3B]" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
