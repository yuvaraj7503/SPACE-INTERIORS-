import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Eye, Layers, Sparkles } from "lucide-react";
import { createPageMetadata, getBreadcrumbSchema, getServiceSchema } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { EnquiryCTA } from "@/components/EnquiryCTA";
import { JsonLd } from "@/components/JsonLd";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/MotionPrimitives";

export const metadata = createPageMetadata({
  title: "3D Visualization | 3D Interior Design Studio in Tamil Nadu",
  description:
    "Photorealistic 4K 3D interior design renders, daylight simulations, and virtual walkthroughs by SPACE INTERIORS PRIVATE LIMITED across Chennai, Dharmapuri, Coimbatore, Salem & Tamil Nadu.",
  path: "/3d-visualization",
  keywords: [
    "3D Interior Design",
    "3D Architectural Visualization Tamil Nadu",
    "Interior 3D Rendering Chennai",
    "Virtual Interior Walkthrough",
  ],
  image: "/images/3d-visualization.jpg",
});

export default function ThreeDVisualizationPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "3D Visualization", path: "/3d-visualization" },
        ])}
      />
      <JsonLd
        data={getServiceSchema({
          name: "3D Interior & Architectural Visualization",
          description:
            "4K photorealistic 3D renders, lighting studies, and virtual walkthroughs for residential and commercial projects.",
          path: "/3d-visualization",
          serviceType: "3D Interior Design",
        })}
      />

      <PageHero
        eyebrow="3D Visualization"
        title="See Your Completed Interior Before a Single Nail Is Driven"
        subtitle="Photorealistic 4K renders, material lighting studies, and immersive 360° walkthroughs that remove every element of guesswork."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "3D Visualization" },
        ]}
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <FadeIn className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-xl border border-[#222222]/10">
                <Image
                  src="/images/3d-visualization.jpg"
                  alt="Photorealistic 3D architectural render of double-height luxury living room"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </FadeIn>

            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Visual Precision"
                title="True-to-Life Lighting, Textures & Proportions"
                description="Our in-house 3D architectural visualization studio translates 2D floor plans into physically accurate digital twins—matching real veneer grains, stone veining, brass reflections, and warm cove lighting."
              />
              <ul className="mt-6 space-y-3">
                {[
                  "4K photorealistic still renders for every room & elevation",
                  "Daylight vs. evening artificial lighting comparisons",
                  "Real-world material & laminate texture mapping",
                  "360° panoramic views for effortless client & family reviews",
                  "Detailed 2D working & millwork drawings for site teams",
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
                  <span>Request 3D Design Package</span>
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
            eyebrow="Why 3D Matters"
            title="Eliminate Costly Site Revisions"
            align="center"
          />

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              {
                icon: Eye,
                title: "100% Design Clarity",
                desc: "Compare color palettes, false ceiling profiles, and furniture proportions side-by-side before ordering materials.",
              },
              {
                icon: Layers,
                title: "Exact Material Alignment",
                desc: "Every tile, marble slab, fabric swatch, and wood laminate shown in our 3D render is sourced for real-world execution.",
              },
              {
                icon: Sparkles,
                title: "Faster Approvals",
                desc: "Homeowners, architects, and corporate stakeholders align rapidly on a single visual source of truth.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="bg-white p-7 rounded-sm border border-[#222222]/10 h-full">
                    <Icon className="w-6 h-6 text-[#C99A3B] mb-4" />
                    <h3 className="font-display text-2xl font-semibold text-[#222222] mb-2">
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

      <EnquiryCTA whatsappMessage="Hello SPACE INTERIORS, I would like to enquire about 3D Interior Visualization services." />
    </>
  );
}
