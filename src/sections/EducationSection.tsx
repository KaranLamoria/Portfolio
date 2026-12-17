"use client";

import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { portfolioData } from "@/data/portfolio";

export function EducationSection() {
  const { education, personal } = portfolioData;

  return (
    <section
      id="education"
      className="relative py-24 sm:py-32 px-4 sm:px-6 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow={education.eyebrow} heading={education.heading} />

        <Reveal>
          <SpotlightCard className="p-7 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E2C799]/25 bg-[#E2C799]/[0.07] px-3.5 py-1.5">
                  <GraduationCap className="h-4 w-4 text-[#E2C799]" />
                  <span className="font-mono-tech text-xs text-[#E2C799]">
                    Undergraduate Engineering
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F4F6]">
                    {education.degree}
                  </h3>
                  <p className="mt-2 text-lg text-[#D1D5DB] font-medium">
                    {education.institution}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-[#A1A6B3] leading-relaxed max-w-2xl">
                  {education.summary}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2 text-xs sm:text-sm text-[#A1A6B3] font-mono-tech">
                  <span className="inline-flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-[#E2C799]" />
                    {education.graduation}
                  </span>
                  <span className="text-white/20" aria-hidden="true">
                    |
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#7DD3FC]" />
                    {personal.location}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4">
                <div className="rounded-2xl border border-white/10 bg-[#070709]/80 p-6 sm:p-7 text-left lg:text-right">
                  <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#6E7485]">
                    {education.cgpaLabel}
                  </span>
                  <div className="mt-2 font-display text-5xl sm:text-6xl font-semibold tracking-tight text-gradient-editorial">
                    {education.cgpa}
                  </div>
                  <p className="mt-2 font-mono-tech text-xs text-[#A1A6B3]">
                    Scale / Academic Record
                  </p>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
