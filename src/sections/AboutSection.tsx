"use client";

import { motion } from "framer-motion";
import {
  Reveal,
  staggerContainerVariants,
  staggerItemVariants,
} from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { portfolioData } from "@/data/portfolio";

export function AboutSection() {
  const { about } = portfolioData;

  return (
    <section id="about" className="relative py-24 sm:py-32 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow={about.eyebrow} heading={about.heading} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-5 space-y-8">
            <p className="text-base sm:text-lg text-[#A1A6B3] leading-relaxed">
              {about.lead}
            </p>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0D0E12]/80 divide-y divide-white/[0.07]">
              {about.quickSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center justify-between gap-4 px-5 py-3.5"
                >
                  <span className="font-mono-tech text-xs uppercase tracking-wider text-[#6E7485]">
                    {spec.label}
                  </span>
                  <span className="text-sm font-medium text-[#F4F4F6] text-right">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            {about.facets.map((facet) => (
              <motion.div key={facet.label} variants={staggerItemVariants}>
                <SpotlightCard className="p-6 h-full">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E2C799]">
                    {facet.label}
                  </span>
                  <h3 className="mt-2.5 font-display text-lg font-semibold text-[#F4F4F6]">
                    {facet.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#A1A6B3] leading-relaxed">
                    {facet.content}
                  </p>
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
