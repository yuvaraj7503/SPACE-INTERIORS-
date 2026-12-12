import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { createPageMetadata, getBreadcrumbSchema, getServiceSchema } from "@/lib/seo";
import { SERVICES_DATA } from "@/lib/content";
import { PageHero } from "@/components/PageHero";
import { EnquiryCTA } from "@/components/EnquiryCTA";
import { JsonLd } from "@/components/JsonLd";
import { FadeIn } from "@/components/MotionPrimitives";

export const metadata = createPageMetadata({
  title: "Our Services | Turnkey Interior Design in Tamil Nadu",
  description:
    "Explore comprehensive interior design services by SPACE INTERIORS PRIVATE LIMITED: Residential Interiors, Commercial Interiors, Modular Kitchens, 3D Visualization, and Exterior Design across Tamil Nadu.",
  path: "/services",
  keywords: [
    "Interior Designers in Tamil Nadu",
    "Residential Interior Design",
    "Commercial Interior Designers",
    "Modular Kitchen Designers",
    "3D Interior Design",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Our Services", path: "/services" },
        ])}
      />
      <JsonLd
        data={getServiceSchema({
          name: "Turnkey Interior Design & Architecture Services",
          description:
            "End-to-end residential, commercial, modular kitchen, 3D visualization, and exterior design services across Tamil Nadu.",
          path: "/services",
          serviceType: "Interior Design",
        })}
      />

      <PageHero
        eyebrow="Complete Capabilities"
        title="End-to-End Interior & Architectural Solutions"
        subtitle="From spatial concept and 3D visualization to factory-engineered modulars and turnkey site execution across Tamil Nadu."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Our Services" },
        ]}
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {SERVICES_DATA.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <FadeIn key={service.slug}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  <div
                    className={`lg:col-span-6 ${
                      reversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-lg border border-[#222222]/10">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      reversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <p className="text-xs uppercase tracking-[0.22em] text-[#C99A3B] font-semibold mb-2">
                      0{idx + 1} • Specialization
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#222222] mb-3">
                      {service.title}
                    </h2>
                    <p className="text-sm font-medium text-[#C99A3B] mb-4">
                      {service.tagline}
                    </p>
                    <p className="text-[#333333]/85 leading-relaxed mb-6">
                      {service.description}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                      {service.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-sm text-[#333333]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#C99A3B] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#222222] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#C99A3B] transition-colors rounded-sm"
                    >
                      <span>Explore {service.shortTitle}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </section>

      <EnquiryCTA />
    </>
  );
}
