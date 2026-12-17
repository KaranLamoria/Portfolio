"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, Database, Globe, Wrench } from "lucide-react";
import type { ComponentType } from "react";
import {
  staggerContainerVariants,
  staggerItemVariants,
} from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const categoryIcons: Record<string, ComponentType<{ className?: string }>> = {
  languages: Code2,
  web: Globe,
  database: Database,
  tools: Wrench,
  ai: Cpu,
};

export function SkillsSection() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 px-4 sm:px-6 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={skills.eyebrow}
          heading={skills.heading}
          note={skills.note}
        />

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid grid-cols-1 md:grid-cols-6 gap-5"
        >
          {skills.categories.map((category, idx) => {
            const Icon = categoryIcons[category.id] ?? Code2;
            const spanClass =
              idx < 3 ? "md:col-span-2" : "md:col-span-3";

            return (
              <motion.div
                key={category.id}
                variants={staggerItemVariants}
                className={cn(spanClass)}
              >
                <SpotlightCard className="p-6 sm:p-7 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2C799]/25 bg-[#E2C799]/[0.08] text-[#E2C799]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono-tech text-[11px] text-[#6E7485]">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-[#F4F4F6]">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#A1A6B3]">
                      {category.subtitle}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/[0.07] flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono-tech text-xs text-[#F4F4F6] transition-colors duration-200 hover:border-[#E2C799]/45 hover:bg-[#E2C799]/[0.08]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
