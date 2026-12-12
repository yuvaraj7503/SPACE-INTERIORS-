import Image from "next/image";
import { Award, CheckCircle2, Compass, ShieldCheck, Users } from "lucide-react";
import { createPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { DESIGN_PROCESS, LOCATION_COVERAGE } from "@/lib/content";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { EnquiryCTA } from "@/components/EnquiryCTA";
import { JsonLd } from "@/components/JsonLd";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/MotionPrimitives";

export const metadata = createPageMetadata({
  title: "About Us | Best Interior Design Company in Tamil Nadu",
  description:
    "Learn about SPACE INTERIORS PRIVATE LIMITED — our leadership, architectural philosophy, quality standards, and turnkey interior design services across Dharmapuri, Chennai, Coimbatore, Salem & Tamil Nadu.",
  path: "/about",
  keywords: [
    "Best Interior Design Company in Tamil Nadu",
    "SPACE INTERIORS PRIVATE LIMITED",
    "Interior Designers in Dharmapuri",
    "Interior Designers in Chennai",
  ],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />

      <PageHero
        eyebrow="Our Story & Philosophy"
        title="Crafting Timeless Interiors Across Tamil Nadu"
        subtitle="SPACE INTERIORS PRIVATE LIMITED is a full-service architectural and interior design firm dedicated to creating functional, luxurious, and enduring environments."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
      />

      {/* Company Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Who We Are"
                title="Where Architectural Discipline Meets Bespoke Craftsmanship"
                description="Headquartered in Chennai with a dedicated regional studio in Dharmapuri, SPACE INTERIORS PRIVATE LIMITED serves homeowners, builders, and enterprises across every major city in Tamil Nadu."
              />
              <div className="mt-6 space-y-4 text-[#333333]/85 leading-relaxed">
                <p>
                  We believe luxury is never loud—it lives in balanced
                  proportions, honest natural materials, effortless storage, and
                  thoughtful lighting that enhances how you feel every day. Our
                  multidisciplinary team of interior architects, 3D visualizers,
                  modular engineers, and site supervisors brings every project
                  from initial concept to flawless handover.
                </p>
                <p>
                  Whether designing a minimalist family residence in Salem, an
                  executive corporate floor in Coimbatore, or a precision-built
                  modular kitchen in Hosur, we uphold strict material
                  transparency, itemized billing, and milestone-driven
                  execution.
                </p>
              </div>
            </div>

            <FadeIn className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-xl border border-[#222222]/10">
                <Image
                  src="/images/luxury-dining.jpg"
                  alt="Signature luxury dining space designed by SPACE INTERIORS PRIVATE LIMITED"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-24 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Standards"
            title="Principles That Define Every Project"
            align="center"
          />

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              {
                icon: Compass,
                title: "Design Integrity",
                desc: "Every layout is custom-engineered for natural light, airflow, and Vastu harmony—never recycled from generic templates.",
              },
              {
                icon: ShieldCheck,
                title: "Certified Materials",
                desc: "We specify BWP IS:710 marine ply, high-density HDHMR, zero-bubble acrylics, and genuine European hardware.",
              },
              {
                icon: Users,
                title: "Dedicated Supervision",
                desc: "A single project manager coordinates civil, carpentry, electrical, and finishing teams with weekly client updates.",
              },
              {
                icon: Award,
                title: "10-Year Warranty",
                desc: "Long-term structural peace of mind backed by responsive post-handover support across Tamil Nadu.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="bg-white p-7 rounded-sm border border-[#222222]/10 h-full">
                    <Icon className="w-6 h-6 text-[#C99A3B] mb-4" />
                    <h3 className="font-display text-xl font-semibold text-[#222222] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#333333]/80 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Process & Statewide Reach */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How We Deliver"
            title="From Concept to Turnkey Handover"
            align="center"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {DESIGN_PROCESS.map((step) => (
              <div
                key={step.step}
                className="p-6 border border-[#222222]/10 rounded-sm bg-white"
              >
                <span className="font-display text-4xl font-bold text-[#C99A3B]/40 block mb-2">
                  {step.step}
                </span>
                <h3 className="font-display text-xl font-semibold text-[#222222] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#333333]/80 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 p-8 bg-[#F5F5F5] rounded-sm border border-[#222222]/10">
            <h3 className="font-display text-2xl font-semibold text-[#222222] mb-4">
              Statewide Service Footprint in Tamil Nadu
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {LOCATION_COVERAGE.map((loc) => (
                <div key={loc.city} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#C99A3B] shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-[#222222]">
                      {loc.city}:
                    </span>{" "}
                    <span className="text-[#333333]/80">{loc.note}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EnquiryCTA />
    </>
  );
}
