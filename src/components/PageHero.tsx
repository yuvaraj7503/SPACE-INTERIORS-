import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { FadeIn } from "./MotionPrimitives";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="relative bg-[#222222] text-white pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 20%, #C99A3B 0%, transparent 50%)",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn direction="down" duration={0.4}>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-white/70">
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <li key={crumb.label} className="flex items-center gap-2">
                    {idx > 0 && (
                      <ChevronRight
                        className="w-3.5 h-3.5 text-[#C99A3B]"
                        aria-hidden="true"
                      />
                    )}
                    {crumb.href && !isLast ? (
                      <Link
                        href={crumb.href}
                        className="hover:text-[#C99A3B] transition-colors"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span
                        className={isLast ? "text-[#C99A3B] font-medium" : ""}
                        aria-current={isLast ? "page" : undefined}
                      >
                        {crumb.label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        </FadeIn>

        <FadeIn delay={0.05}>
          {eyebrow && (
            <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#C99A3B] font-semibold mb-3">
              {eyebrow}
            </p>
          )}
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white max-w-4xl leading-[1.1]">
            {title}
          </h1>
          <div className="w-20 h-[2px] bg-[#C99A3B] my-6" />
          <p className="text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
