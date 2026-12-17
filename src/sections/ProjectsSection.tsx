"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock, FolderGit2, Layers } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import {
  staggerContainerVariants,
  staggerItemVariants,
} from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  const { projects } = portfolioData;

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 px-4 sm:px-6 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={projects.eyebrow}
          heading={projects.heading}
          note={projects.note}
        />

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {projects.items.map((project) => (
            <motion.article
              key={project.id}
              variants={staggerItemVariants}
              className="h-full"
            >
              <SpotlightCard
                tilt
                className={cn(
                  "p-6 sm:p-7 h-full flex flex-col justify-between",
                  project.isUpcomingSlot && "border-dashed border-white/15"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#E2C799]">
                        {project.isUpcomingSlot ? (
                          <Layers className="h-4 w-4" />
                        ) : (
                          <FolderGit2 className="h-4 w-4" />
                        )}
                      </span>
                      <span className="font-mono-tech text-xs text-[#6E7485]">
                        {project.index}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2C799]/25 bg-[#E2C799]/[0.07] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-[#E2C799]">
                      <Clock className="h-3 w-3" />
                      {project.status}
                    </span>
                  </div>

                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#7DD3FC]">
                    {project.category}
                  </p>

                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F4F4F6]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm text-[#A1A6B3] leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono-tech text-[11px] text-[#D1D5DB]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={project.githubPlaceholderLabel}
                      className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#F4F4F6] hover:border-[#E2C799]/50 hover:bg-white/[0.08] transition-colors"
                    >
                      <GithubIcon className="h-3.5 w-3.5 text-[#E2C799]" />
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                    </a>
                  ) : null}

                  {project.liveDemoUrl ? (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#E2C799] px-4 py-2 text-xs font-medium text-[#070709] hover:bg-[#ebd4ab] transition-colors"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.07] bg-white/[0.02] px-4 py-2 font-mono-tech text-[11px] text-[#6E7485]"
                    >
                      {project.liveDemoLabel ?? "Demo Pending"}
                    </span>
                  )}
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
