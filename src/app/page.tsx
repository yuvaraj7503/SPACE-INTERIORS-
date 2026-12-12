import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Layers,
  MapPin,
  MessageCircle,
  Quote,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import {
  DESIGN_PROCESS,
  LOCATION_COVERAGE,
  PROJECTS_DATA,
  SERVICES_DATA,
  TESTIMONIALS,
  WHY_CHOOSE_US,
} from "@/lib/content";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { SectionHeading } from "@/components/SectionHeading";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";

export const metadata = createPageMetadata({
  title: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`,
  description:
    "Best Interior Design Company in Tamil Nadu. SPACE INTERIORS PRIVATE LIMITED crafts luxury home interiors, modular kitchens, commercial offices, 3D visualization & exterior designs in Chennai, Dharmapuri, Coimbatore, Salem & Hosur.",
  path: "/",
  keywords: [
    "Interior Designers in Tamil Nadu",
    "Best Interior Design Company in Tamil Nadu",
    "Home Interior Designers",
    "Luxury Home Interiors",
    "Interior Designers in Chennai",
    "Interior Designers in Dharmapuri",
    "Interior Designers in Coimbatore",
    "Interior Designers in Salem",
    "Interior Designers in Hosur",
  ],
});

export default function HomePage() {
  return (
    <>
      {/* 2. Full-Width Interior Design Hero Section */}
      <section className="relative min-h-[85vh] sm:min-h-[92vh] flex items-center bg-[#222222] text-white pt-20 overflow-hidden">
        <Image
          src="/images/hero-living.jpg"
          alt="Luxury minimalist living room interior designed by SPACE INTERIORS PRIVATE LIMITED in Tamil Nadu"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#222222]/95 via-[#222222]/70 to-[#222222]/30"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-28 w-full">
          <FadeIn direction="up" duration={0.65} className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-[0.26em] text-[#C99A3B] font-semibold mb-5">
              <span className="w-8 h-[1px] bg-[#C99A3B]" />
              <span>Tamil Nadu&apos;s Premier Interior Studio</span>
            </p>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.06] text-white mb-6">
              Designing Spaces.
              <br />
              <span className="text-[#C99A3B]">Creating Experiences.</span>
            </h1>
            <p className="text-base sm:text-xl text-white/85 leading-relaxed max-w-2xl mb-9">
              SPACE INTERIORS PRIVATE LIMITED delivers bespoke luxury home
              interiors, precision modular kitchens, corporate offices, 3D
              visualizations, and architectural exteriors across Chennai,
              Dharmapuri, Coimbatore, Salem, and all of Tamil Nadu.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C99A3B] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#D8B15E] transition-colors rounded-sm"
              >
                <span>Book Free Design Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/40 text-white text-xs font-semibold uppercase tracking-widest hover:border-[#C99A3B] hover:text-[#C99A3B] transition-colors rounded-sm"
              >
                <span>Explore Our Projects</span>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 3. Company Introduction */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="About SPACE INTERIORS"
                title="Architectural Precision Meets Timeless Luxury"
                description="Founded with a commitment to elevating residential and commercial environments across Tamil Nadu, SPACE INTERIORS PRIVATE LIMITED blends modern minimalist aesthetics with functional Indian ergonomics."
              />
              <FadeIn delay={0.1} className="mt-6 space-y-4 text-[#333333]/85">
                <p className="leading-relaxed">
                  Every home and workspace we craft begins with deep listening—how
                  natural light enters your rooms, how your family gathers, or how
                  your clients experience your brand. From concept sketches and
                  photorealistic 3D renders to factory-finished modular cabinetry
                  and turnkey site handover, we manage every detail under one
                  accountable roof.
                </p>
              </FadeIn>

              <div className="grid grid-cols-3 gap-3 sm:gap-6 mt-10 pt-8 border-t border-[#222222]/10">
                <div>
                  <div className="font-display text-2xl sm:text-4xl font-bold text-[#222222]">
                    250<span className="text-[#C99A3B]">+</span>
                  </div>
                  <p className="text-[11px] sm:text-xs uppercase tracking-wider text-[#333333]/70 mt-1">
                    Spaces Delivered
                  </p>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-4xl font-bold text-[#222222]">
                    12<span className="text-[#C99A3B]">+</span>
                  </div>
                  <p className="text-[11px] sm:text-xs uppercase tracking-wider text-[#333333]/70 mt-1">
                    TN Cities Served
                  </p>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-4xl font-bold text-[#222222]">
                    10<span className="text-[#C99A3B]"> Yr</span>
                  </div>
                  <p className="text-[11px] sm:text-xs uppercase tracking-wider text-[#333333]/70 mt-1">
                    Quality Warranty
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#222222] hover:text-[#C99A3B] transition-colors"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="w-4 h-4 text-[#C99A3B]" />
                </Link>
              </div>
            </div>

            <FadeIn
              delay={0.15}
              direction="left"
              className="lg:col-span-6 relative"
            >
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-xl border border-[#222222]/10">
                <Image
                  src="/images/interior-details.jpg"
                  alt="Bespoke fluted wood joinery and brushed brass interior detail by SPACE INTERIORS"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="hidden sm:block absolute -bottom-6 -left-6 bg-[#222222] text-white p-6 rounded-sm shadow-xl max-w-xs border-l-4 border-[#C99A3B]">
                <p className="font-display text-xl font-semibold text-[#C99A3B]">
                  Turnkey Excellence
                </p>
                <p className="text-xs text-white/80 mt-1 leading-relaxed">
                  Single-point accountability from 3D concept to final site
                  handover across Tamil Nadu.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 4. Our Expertise */}
      <section className="py-16 sm:py-24 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Expertise"
            title="Craftsmanship Built on Four Core Pillars"
            align="center"
          />

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              {
                icon: Compass,
                title: "Intelligent Space Planning",
                text: "Ergonomic circulation, natural ventilation, and Vastu-conscious layouts tailored to modern South Indian living.",
              },
              {
                icon: Layers,
                title: "Curated Luxury Materials",
                text: "BWP marine plywood, Italian stone, fluted veneers, and German soft-close hardware built to last decades.",
              },
              {
                icon: Sparkles,
                title: "Photorealistic 3D Clarity",
                text: "4K visualizations and lighting simulations let you approve every corner before execution starts.",
              },
              {
                icon: ShieldCheck,
                title: "Milestone-Tracked Delivery",
                text: "Dedicated site engineers, transparent itemized BOQs, and guaranteed handover timelines.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="bg-white p-7 rounded-sm border border-[#222222]/10 h-full hover:border-[#C99A3B] transition-colors shadow-sm">
                    <div className="w-11 h-11 rounded-sm bg-[#222222] text-[#C99A3B] flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#222222] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#333333]/80 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 5. Services Overview */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="What We Do"
              title="Comprehensive Interior & Architectural Services"
              description="Specialized design and turnkey execution tailored for homes, apartments, villas, offices, and commercial landmarks."
            />
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#222222] hover:text-[#C99A3B] transition-colors shrink-0"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4 text-[#C99A3B]" />
            </Link>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_DATA.map((service) => (
              <StaggerItem key={service.slug}>
                <Link
                  href={service.href}
                  className="group block bg-white border border-[#222222]/10 rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all h-full flex flex-col"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#F5F5F5]">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-display text-2xl font-semibold text-[#222222] group-hover:text-[#C99A3B] transition-colors mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#333333]/80 leading-relaxed mb-5 flex-1">
                      {service.description}
                    </p>
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#222222] group-hover:text-[#C99A3B] transition-colors">
                      <span>Explore Service</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C99A3B]" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 6. Featured Projects */}
      <section className="py-20 sm:py-28 bg-[#222222] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Portfolio"
              title="Featured Projects Across Tamil Nadu"
              description="Explore a curated selection of luxury residences, corporate hubs, modular kitchens, and architectural elevations delivered by our team."
              light
            />
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C99A3B] hover:text-white transition-colors shrink-0"
            >
              <span>All Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROJECTS_DATA.slice(0, 3).map((project) => (
              <StaggerItem key={project.id}>
                <div className="group bg-[#333333]/60 border border-white/10 rounded-sm overflow-hidden h-full flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 px-3 py-1 bg-[#222222]/90 text-[#C99A3B] text-[10px] font-semibold uppercase tracking-widest rounded-sm">
                      {project.category}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-display text-2xl font-semibold text-white mb-2">
                      {project.title}
                    </h3>
                    <p className="flex items-center gap-1.5 text-xs text-[#C99A3B] mb-3">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>
                        {project.location} • {project.area}
                      </span>
                    </p>
                    <p className="text-sm text-white/75 leading-relaxed mb-5 flex-1">
                      {project.summary}
                    </p>
                    <Link
                      href="/projects"
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white hover:text-[#C99A3B] transition-colors"
                    >
                      <span>View Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C99A3B]" />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 7. Residential Interior Showcase */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <FadeIn className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] rounded-sm overflow-hidden shadow-md">
                <Image
                  src="/images/luxury-bedroom.jpg"
                  alt="Luxury residential master bedroom suite in Tamil Nadu"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] rounded-sm overflow-hidden shadow-md mt-8">
                <Image
                  src="/images/luxury-dining.jpg"
                  alt="Modern luxury marble dining room by SPACE INTERIORS"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </FadeIn>

            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Residential Showcase"
                title="Sanctuaries Designed for Modern Living"
                description="Whether it is a contemporary duplex in Dharmapuri, a sea-facing apartment in Chennai, or an ancestral villa renovation in Coimbatore, our residential interiors balance warmth, storage, and architectural poise."
              />
              <ul className="mt-6 space-y-3">
                {[
                  "Bespoke living, dining, and double-height foyer concepts",
                  "Master bedrooms with walk-in wardrobes and acoustic calm",
                  "Custom pooja units blending tradition with minimalist geometry",
                  "Layered warm architectural lighting & false ceiling detailing",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-[#333333]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#C99A3B] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  href="/residential-interiors"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#222222] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#C99A3B] transition-colors rounded-sm"
                >
                  <span>Explore Residential Interiors</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Commercial Interior Showcase */}
      <section className="py-20 sm:py-28 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <SectionHeading
                eyebrow="Commercial Showcase"
                title="Workspaces & Retail That Command Confidence"
                description="Your physical space is your brand's strongest ambassador. We design high-performance corporate offices, flagship showrooms, clinics, and hospitality lounges across Tamil Nadu."
              />
              <ul className="mt-6 space-y-3">
                {[
                  "Executive cabins, boardrooms & acoustic glass partitions",
                  "High-impact reception lounges with custom stone & brass inlays",
                  "Ergonomic workstation planning & structured MEP integration",
                  "Fast-track commercial fit-outs with minimal business downtime",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-[#333333]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#C99A3B] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  href="/commercial-interiors"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#222222] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#C99A3B] transition-colors rounded-sm"
                >
                  <span>Explore Commercial Interiors</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <FadeIn
              delay={0.1}
              className="lg:col-span-6 order-1 lg:order-2 relative"
            >
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-xl border border-[#222222]/10">
                <Image
                  src="/images/commercial-office.jpg"
                  alt="Modern corporate executive office and reception by SPACE INTERIORS"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 9. Before-and-After Gallery */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Transformation"
            title="From Bare Shell to Timeless Luxury"
            description="Drag the slider below to compare an unfinished concrete residential shell with our completed turnkey interior execution."
            align="center"
          />
          <FadeIn delay={0.1} className="mt-10">
            <BeforeAfterSlider />
          </FadeIn>
          <div className="mt-8 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#222222] hover:text-[#C99A3B] transition-colors"
            >
              <span>View Full Design Gallery</span>
              <ArrowRight className="w-4 h-4 text-[#C99A3B]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Why Choose SPACE INTERIORS */}
      <section className="py-16 sm:py-24 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The SPACE INTERIORS Promise"
            title="Why Discerning Clients Across Tamil Nadu Trust Us"
            align="center"
          />
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {WHY_CHOOSE_US.map((item) => (
              <StaggerItem key={item.title}>
                <div className="bg-white p-7 rounded-sm border-t-2 border-[#C99A3B] shadow-sm h-full">
                  <Award className="w-6 h-6 text-[#C99A3B] mb-4" />
                  <h3 className="font-display text-xl font-semibold text-[#222222] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#333333]/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 11. Our Design Process */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How We Work"
            title="A Seamless Four-Step Design & Execution Journey"
            align="center"
          />

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">
            {DESIGN_PROCESS.map((stage) => (
              <StaggerItem key={stage.step}>
                <div className="relative p-6 border border-[#222222]/10 rounded-sm bg-white h-full">
                  <span className="font-display text-5xl font-bold text-[#C99A3B]/25 block mb-3">
                    {stage.step}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[#222222] mb-2">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-[#333333]/80 leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 12. Customer Testimonials */}
      <section className="py-20 sm:py-24 bg-[#222222] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Client Stories"
            title="Trusted by Homeowners & Businesses"
            align="center"
            light
          />

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {TESTIMONIALS.map((t) => (
              <StaggerItem key={t.id}>
                <div className="bg-[#333333]/60 border border-white/10 p-7 rounded-sm h-full flex flex-col">
                  <Quote className="w-7 h-7 text-[#C99A3B] mb-4" />
                  <p className="text-sm sm:text-base text-white/85 leading-relaxed italic mb-6 flex-1">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="pt-4 border-t border-white/10">
                    <div className="font-display text-lg font-semibold text-white">
                      {t.name}
                    </div>
                    <div className="text-xs text-[#C99A3B]">
                      {t.role} • {t.location}
                    </div>
                    <div className="text-[11px] text-white/60 mt-0.5">
                      {t.projectType}
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 13. Service Location Coverage */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Regional Presence"
            title="Interior Designers Serving Every Major City in Tamil Nadu"
            description="From our Chennai headquarters and Dharmapuri studio, our site teams deliver turnkey interior design and architectural services statewide."
            align="center"
          />

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            {LOCATION_COVERAGE.map((loc) => (
              <StaggerItem key={loc.city}>
                <div className="p-5 bg-[#F5F5F5] rounded-sm border border-[#222222]/5 h-full">
                  <div className="flex items-center gap-2 font-display text-xl font-semibold text-[#222222] mb-1.5">
                    <MapPin className="w-4 h-4 text-[#C99A3B]" />
                    <span>{loc.city}</span>
                  </div>
                  <p className="text-xs text-[#333333]/80 leading-relaxed">
                    {loc.note}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 14. WhatsApp Enquiry Section */}
      <section className="py-16 sm:py-20 bg-[#F5F5F5] border-t border-[#222222]/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <p className="text-xs uppercase tracking-[0.22em] text-[#C99A3B] font-semibold mb-3">
              Instant Consultation
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#222222] mb-4">
              Speak Directly With Our Design Team on WhatsApp
            </h2>
            <p className="text-base text-[#333333]/85 max-w-2xl mx-auto mb-8 leading-relaxed">
              Share your floor plan, square footage, or site location in Tamil
              Nadu and receive prompt guidance on design timelines, modular
              specifications, and project estimates.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#222222] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#C99A3B] transition-colors rounded-sm"
              >
                <MessageCircle className="w-4 h-4 text-[#C99A3B]" />
                <span>Start WhatsApp Enquiry</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-[#222222] text-[#222222] text-xs font-semibold uppercase tracking-widest hover:bg-[#222222] hover:text-white transition-colors rounded-sm"
              >
                <span>Schedule Site Visit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
