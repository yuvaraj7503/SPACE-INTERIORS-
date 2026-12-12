import { createPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ProjectsClient } from "@/components/ProjectsClient";
import { EnquiryCTA } from "@/components/EnquiryCTA";
import { JsonLd } from "@/components/JsonLd";

export const metadata = createPageMetadata({
  title: "Our Projects | Luxury Interior Design Portfolio in Tamil Nadu",
  description:
    "Browse completed residential interiors, corporate offices, modular kitchens, 3D visualizations, and villa exteriors across Chennai, Dharmapuri, Coimbatore, Salem, Hosur & Madurai.",
  path: "/projects",
  keywords: [
    "Interior Design Portfolio Tamil Nadu",
    "Completed Interior Projects Chennai",
    "Residential Villa Projects Coimbatore",
    "Interior Designers in Dharmapuri",
  ],
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Our Projects", path: "/projects" },
        ])}
      />

      <PageHero
        eyebrow="Selected Works"
        title="Signature Projects Across Tamil Nadu"
        subtitle="Filter our portfolio by category to explore how SPACE INTERIORS PRIVATE LIMITED brings residential, commercial, kitchen, and architectural concepts to life."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Our Projects" },
        ]}
      />

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectsClient />
        </div>
      </section>

      <EnquiryCTA />
    </>
  );
}
