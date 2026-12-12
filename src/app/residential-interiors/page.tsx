import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { createPageMetadata, getBreadcrumbSchema, getServiceSchema } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { EnquiryCTA } from "@/components/EnquiryCTA";
import { JsonLd } from "@/components/JsonLd";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/MotionPrimitives";

export const metadata = createPageMetadata({
  title: "Residential Interiors | Luxury Home Interior Designers in Tamil Nadu",
  description:
    "Bespoke residential interior design for villas, apartments, and independent homes in Chennai, Dharmapuri, Coimbatore, Salem & Hosur. Living rooms, bedrooms, wardrobes & turnkey execution.",
  path: "/residential-interiors",
  keywords: [
    "Residential Interior Design",
    "Home Interior Designers",
    "Luxury Home Interiors",
    "Interior Designers in Dharmapuri",
    "Interior Designers in Chennai",
  ],
  image: "/images/luxury-bedroom.jpg",
});

export default function ResidentialInteriorsPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Residential Interiors", path: "/residential-interiors" },
        ])}
      />
      <JsonLd
        data={getServiceSchema({
          name: "Residential Interior Design Services",
          description:
            "Custom luxury home interiors for apartments, duplexes, and independent villas across Tamil Nadu.",
          path: "/residential-interiors",
          serviceType: "Residential Interior Design",
        })}
      />

      <PageHero
        eyebrow="Residential Interiors"
        title="Luxury Homes Crafted Around Your Family"
        subtitle="Thoughtful residential interior design for villas, duplexes, and apartments across Chennai, Dharmapuri, Coimbatore, Salem, and all of Tamil Nadu."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Residential Interiors" },
        ]}
      />

      {/* Intro */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Bespoke Living"
                title="Every Room Designed With Warmth, Order & Elegance"
                description="Your home should feel effortlessly calm the moment you step inside. We combine clutter-free custom storage, warm architectural lighting, and tactile natural finishes tailored to Tamil Nadu's climate."
              />
              <ul className="mt-6 space-y-3">
                {[
                  "Grand living rooms, TV feature walls & foyer consoles",
                  "Master bedrooms with acoustic calm & walk-in closets",
                  "Floor-to-ceiling wardrobes with soft-close accessories",
                  "Custom pooja rooms blending traditional carving with modern lines",
                  "False ceiling, cove lighting, curtains & bespoke loose furniture",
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
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#222222] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#C99A3B] transition-colors rounded-sm"
                >
                  <span>Get Home Design Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#222222] text-[#222222] text-xs font-semibold uppercase tracking-widest hover:bg-[#222222] hover:text-white transition-colors rounded-sm"
                >
                  <span>View Home Projects</span>
                </Link>
              </div>
            </div>

            <FadeIn className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-xl border border-[#222222]/10">
                <Image
                  src="/images/luxury-bedroom.jpg"
                  alt="Luxury master bedroom interior by SPACE INTERIORS PRIVATE LIMITED"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Room-by-Room Solutions */}
      <section className="py-16 sm:py-24 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Room-by-Room"
            title="Complete Residential Design Scope"
            align="center"
          />

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              {
                title: "Living & Dining Spaces",
                image: "/images/luxury-dining.jpg",
                alt: "Modern luxury dining room interior",
                desc: "Statement marble dining tables, bespoke sofas, brass-inlaid wall panelling, and layered chandelier & cove lighting.",
              },
              {
                title: "Master & Kids Bedrooms",
                image: "/images/wardrobe-bedroom.jpg",
                alt: "Contemporary luxury bedroom with fluted glass wardrobe",
                desc: "Upholstered headboards, fluted timber accents, ergonomic study corners, and space-maximizing sliding wardrobes.",
              },
              {
                title: "Joinery & Architectural Details",
                image: "/images/interior-details.jpg",
                alt: "Custom fluted wood and brass cabinetry details",
                desc: "Precision-crafted crockery units, bar counters, vanity cabinets, and Vastu-compliant pooja mandirs.",
              },
            ].map((card) => (
              <StaggerItem key={card.title}>
                <div className="bg-white rounded-sm overflow-hidden border border-[#222222]/10 shadow-sm h-full flex flex-col">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1">
                    <h3 className="font-display text-2xl font-semibold text-[#222222] mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#333333]/80 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <EnquiryCTA whatsappMessage="Hello SPACE INTERIORS, I would like to enquire about Residential Interior Design for my home." />
    </>
  );
}
