import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { createPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";

export const metadata = createPageMetadata({
  title: "Contact Us | Book a Free Interior Design Consultation",
  description:
    "Contact SPACE INTERIORS PRIVATE LIMITED in Chennai & Dharmapuri for luxury home interiors, modular kitchens, commercial spaces, 3D visualization, and exterior design across Tamil Nadu.",
  path: "/contact",
  keywords: [
    "Contact Interior Designers Tamil Nadu",
    "Interior Designers in Dharmapuri Contact",
    "Interior Designers in Chennai Contact",
    "Free Interior Design Consultation",
  ],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />

      <PageHero
        eyebrow="Get In Touch"
        title="Let's Design Your Next Space Together"
        subtitle="Book a complimentary consultation or site visit anywhere in Tamil Nadu. Our senior design consultants are ready to assist you."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
      />

      <section className="py-16 sm:py-24 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Contact Details Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white p-7 rounded-sm border border-[#222222]/10 shadow-sm">
                <p className="text-xs uppercase tracking-[0.2em] text-[#C99A3B] font-semibold mb-2">
                  Direct Channels
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#222222] mb-6">
                  SPACE INTERIORS PRIVATE LIMITED
                </h2>

                <div className="space-y-5 text-sm text-[#333333]">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#C99A3B] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-[#222222]">
                        Chennai Studio (Headquarters)
                      </div>
                      <p className="text-[#333333]/80 mt-0.5">
                        {SITE_CONFIG.address.street}, {SITE_CONFIG.address.city}
                        , {SITE_CONFIG.address.state} -{" "}
                        {SITE_CONFIG.address.postalCode}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#C99A3B] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-[#222222]">
                        Dharmapuri Regional Office
                      </div>
                      <p className="text-[#333333]/80 mt-0.5">
                        {SITE_CONFIG.branchOffice.street},{" "}
                        {SITE_CONFIG.branchOffice.city},{" "}
                        {SITE_CONFIG.branchOffice.state} -{" "}
                        {SITE_CONFIG.branchOffice.postalCode}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <Phone className="w-5 h-5 text-[#C99A3B] shrink-0" />
                    <a
                      href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                      className="font-medium hover:text-[#C99A3B] transition-colors"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <Mail className="w-5 h-5 text-[#C99A3B] shrink-0" />
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="font-medium hover:text-[#C99A3B] transition-colors"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <Clock className="w-5 h-5 text-[#C99A3B] shrink-0" />
                    <span className="text-[#333333]/80">
                      {SITE_CONFIG.hours}
                    </span>
                  </div>
                </div>

                <div className="mt-7 pt-6 border-t border-[#F5F5F5]">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#222222] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#C99A3B] transition-colors rounded-sm"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C99A3B]" />
                    <span>Instant WhatsApp Consultation</span>
                  </a>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="bg-white p-2 rounded-sm border border-[#222222]/10 shadow-sm overflow-hidden">
                <iframe
                  title="SPACE INTERIORS PRIVATE LIMITED Tamil Nadu Location Map"
                  src="https://www.google.com/maps?q=Anna+Salai+Teynampet+Chennai+Tamil+Nadu&output=embed"
                  width="100%"
                  height="260"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full rounded-sm border-0"
                />
              </div>
            </div>

            {/* Contact Form Column */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
