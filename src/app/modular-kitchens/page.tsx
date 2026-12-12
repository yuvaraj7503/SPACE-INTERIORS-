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
  title: "Modular Kitchens | Luxury Modular Kitchen Designers in Tamil Nadu",
  description:
    "Custom German-grade modular kitchens in Tamil Nadu by SPACE INTERIORS PRIVATE LIMITED. Island, L-shaped, U-shaped & parallel kitchens in Dharmapuri, Chennai, Coimbatore, Salem & Hosur.",
  path: "/modular-kitchens",
  keywords: [
    "Modular Kitchen Designers",
    "Luxury Modular Kitchens Tamil Nadu",
    "Modular Kitchen Dharmapuri",
    "Modular Kitchen Chennai",
  ],
  image: "/images/modular-kitchen.jpg",
});

export default function ModularKitchensPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Modular Kitchens", path: "/modular-kitchens" },
        ])}
      />
      <JsonLd
        data={getServiceSchema({
          name: "Custom Modular Kitchen Design & Installation",
          description:
            "Waterproof BWP marine ply and HDHMR modular kitchens with European soft-close hardware across Tamil Nadu.",
          path: "/modular-kitchens",
          serviceType: "Modular Kitchen Design",
        })}
      />

      <PageHero
        eyebrow="Modular Kitchens"
        title="Precision-Engineered Kitchens for Culinary Mastery"
        subtitle="Factory-finished, moisture-resistant modular kitchens designed for heavy Indian cooking and effortless modern entertaining."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Modular Kitchens" },
        ]}
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Ergonomic Excellence"
                title="Built With Marine-Grade Durability & Luxury Finishes"
                description="We design kitchens around the golden work triangle—optimizing prep, cooking, and washing zones with zero wasted corners and effortless maintenance."
              />
              <ul className="mt-6 space-y-3">
                {[
                  "BWP IS:710 Marine Plywood & moisture-resistant HDHMR carcasses",
                  "Anti-fingerprint matte acrylic, PU lacquer, fluted glass & veneer shutters",
                  "Hettich & Blum soft-close tandem boxes, corner carousels & tall pantries",
                  "Quartz, granite & Italian marble waterfall countertops",
                  "Concealed appliance towers, chimney ducting & under-cabinet LED strips",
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
                  <span>Book Kitchen Measurement</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <FadeIn className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-xl border border-[#222222]/10">
                <Image
                  src="/images/modular-kitchen.jpg"
                  alt="Luxury matte charcoal and gold modular island kitchen"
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
            eyebrow="Layouts"
            title="Kitchen Configurations Tailored to Your Floor Plan"
            align="center"
          />

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              {
                name: "Island Kitchens",
                desc: "Expansive central prep and breakfast island ideal for open-plan villas and luxury residences.",
              },
              {
                name: "L-Shaped Kitchens",
                desc: "Versatile corner-maximizing layout suited for modern apartments and compact family homes.",
              },
              {
                name: "U-Shaped Kitchens",
                desc: "Maximum counter and overhead storage across three walls for serious culinary workflows.",
              },
              {
                name: "Parallel Galley Kitchens",
                desc: "High-efficiency two-wall wet and dry zone separation with seamless appliance integration.",
              },
            ].map((layout) => (
              <StaggerItem key={layout.name}>
                <div className="bg-white p-6 rounded-sm border-t-2 border-[#C99A3B] shadow-sm h-full">
                  <h3 className="font-display text-xl font-semibold text-[#222222] mb-2">
                    {layout.name}
                  </h3>
                  <p className="text-sm text-[#333333]/80 leading-relaxed">
                    {layout.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <EnquiryCTA whatsappMessage="Hello SPACE INTERIORS, I would like a quote for a custom Modular Kitchen." />
    </>
  );
}
