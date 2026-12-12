import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, Layers, ShieldCheck } from "lucide-react";
import { createPageMetadata, getBreadcrumbSchema, getServiceSchema } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { EnquiryCTA } from "@/components/EnquiryCTA";
import { JsonLd } from "@/components/JsonLd";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/MotionPrimitives";

export const metadata = createPageMetadata({
  title: "Commercial Interiors | Corporate & Retail Designers in Tamil Nadu",
  description:
    "Commercial interior designers in Tamil Nadu for corporate offices, executive boardrooms, retail showrooms, clinics & hospitality spaces in Chennai, Coimbatore, Salem, Dharmapuri & Hosur.",
  path: "/commercial-interiors",
  keywords: [
    "Commercial Interior Designers",
    "Office Interior Designers in Chennai",
    "Corporate Interior Design Tamil Nadu",
    "Showroom Interior Designers",
  ],
  image: "/images/commercial-office.jpg",
});

export default function CommercialInteriorsPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Commercial Interiors", path: "/commercial-interiors" },
        ])}
      />
      <JsonLd
        data={getServiceSchema({
          name: "Commercial Interior Design Services",
          description:
            "Turnkey corporate office, retail showroom, clinic, and hospitality interior design across Tamil Nadu.",
          path: "/commercial-interiors",
          serviceType: "Commercial Interior Design",
        })}
      />

      <PageHero
        eyebrow="Commercial Interiors"
        title="Workspaces & Flagship Spaces Built for Brand Authority"
        subtitle="We design productive offices, executive boardrooms, retail showrooms, and hospitality lounges across Chennai, Coimbatore, Salem, Hosur, and Dharmapuri."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Commercial Interiors" },
        ]}
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <FadeIn className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-xl border border-[#222222]/10">
                <Image
                  src="/images/commercial-office.jpg"
                  alt="Luxury corporate office reception and conference suite in Tamil Nadu"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </FadeIn>

            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Enterprise & Retail"
                title="Functional Clarity That Elevates Every Client Impression"
                description="From tech hubs in Coimbatore and Chennai to flagship jewellery and textile showrooms in Salem, Erode, and Madurai, we engineer commercial spaces that inspire teams and impress visitors."
              />
              <ul className="mt-6 space-y-3">
                {[
                  "Brand-aligned reception lobbies & waiting lounges",
                  "Acoustic double-glazed cabins and AV-ready boardrooms",
                  "Modular workstations, HVAC coordination & structured cabling",
                  "Custom retail display fixtures & high-CRI product lighting",
                  "Strict safety compliance and fast-track turnkey execution",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-[#333333]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#C99A3B] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#222222] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#C99A3B] transition-colors rounded-sm"
                >
                  <span>Request Commercial Proposal</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Sectors We Serve"
            title="Tailored Commercial Environments"
            align="center"
          />

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              {
                icon: Building2,
                title: "Corporate Offices & IT Parks",
                desc: "Agile workfloors, executive suites, townhall zones, and acoustic meeting pods designed for modern hybrid teams.",
              },
              {
                icon: Layers,
                title: "Retail Showrooms & Boutiques",
                desc: "Luxury customer journeys, custom display vitrines, and accent lighting engineered to maximize product appeal.",
              },
              {
                icon: ShieldCheck,
                title: "Clinics, Lounges & Hospitality",
                desc: "Hygienic, calming patient receptions, executive lounges, and boutique dining interiors with durable commercial finishes.",
              },
            ].map((sector) => {
              const Icon = sector.icon;
              return (
                <StaggerItem key={sector.title}>
                  <div className="bg-white p-7 rounded-sm border border-[#222222]/10 h-full">
                    <Icon className="w-6 h-6 text-[#C99A3B] mb-4" />
                    <h3 className="font-display text-2xl font-semibold text-[#222222] mb-2">
                      {sector.title}
                    </h3>
                    <p className="text-sm text-[#333333]/80 leading-relaxed">
                      {sector.desc}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      <EnquiryCTA whatsappMessage="Hello SPACE INTERIORS, I would like to discuss a Commercial Interior Design project." />
    </>
  );
}
