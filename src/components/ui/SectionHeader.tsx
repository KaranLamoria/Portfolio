"use client";

import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  note?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  heading,
  note,
  className,
}: SectionHeaderProps) {
  return (
    <Reveal className={cn("mb-12 md:mb-16", className)}>
      <div className="flex items-center gap-4 mb-4">
        <span className="font-mono-tech text-xs tracking-[0.22em] uppercase text-[#E2C799]">
          {eyebrow}
        </span>
        <span className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-[#E2C799]/50 to-transparent" />
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.12] text-[#F4F4F6] max-w-3xl">
        {heading}
      </h2>
      {note ? (
        <p className="mt-4 text-sm sm:text-base text-[#A1A6B3] max-w-2xl leading-relaxed">
          {note}
        </p>
      ) : null}
    </Reveal>
  );
}
