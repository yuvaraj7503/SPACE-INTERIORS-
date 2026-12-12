import { createPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { GalleryClient } from "@/components/GalleryClient";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { SectionHeading } from "@/components/SectionHeading";
import { EnquiryCTA } from "@/components/EnquiryCTA";
import { JsonLd } from "@/components/JsonLd";

export const metadata = createPageMetadata({
  title: "Gallery | Luxury Interior Design Inspiration & Transformations",
  description:
    "Explore the SPACE INTERIORS PRIVATE LIMITED gallery featuring luxury living rooms, bedrooms, modular kitchens, corporate offices, exterior facades, and before-and-after transformations.",
  path: "/gallery",
  keywords: [
    "Interior Design Gallery Tamil Nadu",
    "Luxury Living Room Photos",
    "Modular Kitchen Gallery",
    "Before and After Interior Design",
  ],
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
      />

      <PageHero
        eyebrow="Visual Showcase"
        title="Design Gallery & Transformations"
        subtitle="Inspect our curated photography across living rooms, master suites, modular kitchens, corporate interiors, and architectural exteriors. Click any image to view in full-screen lightbox."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Gallery" },
        ]}
      />

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GalleryClient />
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F5F5F5]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Before & After"
            title="See the Complete Site Transformation"
            description="Slide across to compare the raw concrete shell with our finished luxury living room execution."
            align="center"
          />
          <div className="mt-10">
            <BeforeAfterSlider />
          </div>
        </div>
      </section>

      <EnquiryCTA />
    </>
  );
}
