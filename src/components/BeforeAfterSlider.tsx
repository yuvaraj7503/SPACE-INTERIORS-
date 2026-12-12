"use client";

import { useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImage?: string;
  afterImage?: string;
  beforeAlt?: string;
  afterAlt?: string;
}

export function BeforeAfterSlider({
  beforeImage = "/images/before-room.jpg",
  afterImage = "/images/after-room.jpg",
  beforeAlt = "Bare concrete residential living room before interior design",
  afterAlt = "Luxury finished residential living room after SPACE INTERIORS transformation",
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(52);

  return (
    <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] overflow-hidden rounded-sm border border-[#222222]/10 bg-[#222222] select-none shadow-lg">
      {/* After Image (Full Background) */}
      <Image
        src={afterImage}
        alt={afterAlt}
        fill
        sizes="(max-width: 1024px) 100vw, 1024px"
        className="object-cover"
      />

      {/* Before Image (Clipped by slider position) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={beforeImage}
          alt={beforeAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 1024px"
          className="object-cover"
        />
      </div>

      {/* Labels */}
      <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-[#222222]/85 text-white text-xs font-semibold uppercase tracking-widest rounded-sm pointer-events-none">
        Before
      </div>
      <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-[#C99A3B] text-white text-xs font-semibold uppercase tracking-widest rounded-sm pointer-events-none">
        After
      </div>

      {/* Divider Line & Handle */}
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 w-0.5 bg-[#C99A3B] z-10 pointer-events-none shadow"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#222222] border-2 border-[#C99A3B] text-white flex items-center justify-center shadow-lg">
          <MoveHorizontal className="w-4 h-4 text-[#C99A3B]" />
        </div>
      </div>

      {/* Accessible Range Input Overlay */}
      <input
        type="range"
        min={5}
        max={95}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Before and after interior comparison slider"
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
      />
    </div>
  );
}
