import { FadeIn } from "./MotionPrimitives";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <FadeIn className={isCenter ? "text-center max-w-3xl mx-auto" : "max-w-3xl"}>
      <p className="text-xs uppercase tracking-[0.22em] text-[#C99A3B] font-semibold mb-3">
        {eyebrow}
      </p>
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.15] ${
          light ? "text-white" : "text-[#222222]"
        }`}
      >
        {title}
      </h2>
      <div
        className={`w-16 h-[2px] bg-[#C99A3B] my-5 ${
          isCenter ? "mx-auto" : ""
        }`}
      />
      {description && (
        <p
          className={`text-base sm:text-lg leading-relaxed ${
            light ? "text-white/80" : "text-[#333333]/85"
          }`}
        >
          {description}
        </p>
      )}
    </FadeIn>
  );
}
