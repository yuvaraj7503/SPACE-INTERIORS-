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
  title: "Exterior Design | Modern Villa Elevation & Facade Designers in Tamil Nadu",
  description:
    "Contemporary residential and commercial exterior design, architectural elevations, facade cladding, louvers, lighting & landscaping across Tamil Nadu by SPACE INTERIORS PRIVATE LIMITED.",
  path: "/exterior-design",
  keywords: [
    "Exterior Design Tamil Nadu",
    "Modern Villa Elevation Designers",
    "Building Facade Design Chennai",
    "Architectural Exterior Dharmapuri",
  ],
  image: "/images/exterior-design.jpg",
});

export default function ExteriorDesignPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Exterior Design", path: "/exterior-design" },
        ])}
      />
      <JsonLd
        data={getServiceSchema({
          name: "Exterior & Architectural Facade Design",
          description:
            "Modern building elevations, facade louvers, stone cladding, exterior lighting, and landscape design across Tamil Nadu.",
          path: "/exterior-design",
          serviceType: "Exterior Architectural Design",
        })}
      />

      <PageHero
        eyebrow="Exterior Design"
        title="Architectural Facades With Unmistakable Presence"
        subtitle="Climate-responsive modern elevations, natural stone cladding, sun-shading louvers, and dramatic architectural lighting built for Tamil Nadu."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Exterior Design" },
        ]}
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Curb Appeal & Climate Science"
                title="Exteriors Engineered for Tropical Sun, Monsoon & Longevity"
                description="Great architecture makes a statement before the front door opens. We design contemporary residential elevations and commercial facades that stay cool, weather gracefully, and glow warmly at dusk."
              />
              <ul className="mt-6 space-y-3">
                {[
                  "Contemporary 2D & 3D architectural facade elevations",
                  "WPC / aluminium wood-grain louvers & heat-reducing jaali screens",
                  "Natural stone, HPL & textured exterior wall cladding",
                  "Compound walls, automated gates & architectural security lighting",
                  "Courtyard landscaping, pergolas & outdoor seating decks",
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
                  <span>Discuss Your Elevation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <FadeIn className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-xl border border-[#222222]/10">
                <Image
                  src="/images/exterior-design.jpg"
                  alt="Modern luxury South Indian villa exterior elevation at dusk"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Exterior Elements"
            title="Cohesive Exterior Detailing"
            align="center"
          />

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              {
                title: "Villa & Bungalow Elevations",
                desc: "Clean cantilevered volumes, recessed balconies, and balanced glass-to-masonry ratios for timeless curb appeal.",
              },
              {
                title: "Facade Lighting & Cladding",
                desc: "IP65-rated warm architectural grazing lights paired with weatherproof stone and high-pressure laminate panels.",
              },
              {
                title: "Landscaping & Courtyards",
                desc: "Tropical planting palettes, natural granite pavers, water features, and shaded sit-out pergolas.",
              },
            ].map((item) => (
              <StaggerItem key={item.title}>
                <div className="bg-white p-7 rounded-sm border-t-2 border-[#C99A3B] shadow-sm h-full">
                  <h3 className="font-display text-2xl font-semibold text-[#222222] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#333333]/80 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <EnquiryCTA whatsappMessage="Hello SPACE INTERIORS, I would like to enquire about Exterior & Elevation Design." />
    </>
  );
}
