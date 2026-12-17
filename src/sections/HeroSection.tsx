"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Terminal,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { ActionLink } from "@/components/ui/MagneticButton";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { portfolioData } from "@/data/portfolio";
import { withBasePath } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const { personal, social, education } = portfolioData;
  const resumeHref = withBasePath(personal.resumePath);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 sm:pt-32 sm:pb-20 px-4 sm:px-6"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 mb-7"
            >
              <span className="h-2 w-2 rounded-full bg-[#E2C799] shadow-[0_0_10px_#E2C799]" />
              <span className="font-mono-tech text-[11px] sm:text-xs tracking-[0.14em] uppercase text-[#A1A6B3]">
                {education.degree} · {education.institution}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
              className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.03em] leading-[1.03] text-gradient-editorial"
            >
              {personal.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
              className="mt-5 font-mono-tech text-xs sm:text-sm tracking-[0.06em] text-[#E2C799] leading-relaxed"
            >
              {personal.headline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: EASE }}
              className="mt-5 text-base sm:text-lg text-[#A1A6B3] max-w-2xl leading-relaxed"
            >
              {personal.heroIntro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <ActionLink href="#projects" variant="primary" className="px-6 py-3">
                <span>View Projects</span>
                <ArrowUpRight className="h-4 w-4" />
              </ActionLink>

              <ActionLink
                href={resumeHref}
                download={personal.resumeFileName}
                variant="secondary"
                className="px-6 py-3"
                title={personal.resumeNote}
              >
                <Download className="h-4 w-4 text-[#E2C799]" />
                <span>Download Resume</span>
              </ActionLink>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-4 pt-6 border-t border-white/[0.08]"
            >
              <a
                href={social.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-xs sm:text-sm text-[#A1A6B3] hover:text-[#F4F4F6] transition-colors"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] group-hover:border-[#E2C799]/40 transition-colors">
                  <GithubIcon className="h-4 w-4" />
                </span>
                <span className="font-mono-tech">{social.github.handle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
              </a>

              <span className="h-4 w-px bg-white/10" aria-hidden="true" />

              <a
                href={social.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-xs sm:text-sm text-[#A1A6B3] hover:text-[#F4F4F6] transition-colors"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] group-hover:border-[#E2C799]/40 transition-colors">
                  <LinkedinIcon className="h-4 w-4" />
                </span>
                <span className="font-mono-tech">{social.linkedin.handle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease: EASE }}
            className="lg:col-span-5"
          >
            <SpotlightCard tilt className="p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-5">
                <div className="flex items-center gap-2.5">
                  <Terminal className="h-4 w-4 text-[#E2C799]" />
                  <span className="font-mono-tech text-xs tracking-wider uppercase text-[#A1A6B3]">
                    developer.profile
                  </span>
                </div>
                <span className="font-mono-tech text-[11px] text-[#7DD3FC]">
                  B.Tech CSE · 2028
                </span>
              </div>

              <div className="space-y-4 font-mono-tech text-xs sm:text-[13px]">
                <div className="flex justify-between gap-4 border-b border-white/[0.05] pb-3">
                  <span className="text-[#6E7485]">name</span>
                  <span className="text-right text-[#F4F4F6]">{personal.name}</span>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/[0.05] pb-3">
                  <span className="text-[#6E7485]">university</span>
                  <span className="text-right text-[#F4F4F6]">
                    {education.institution}
                  </span>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/[0.05] pb-3">
                  <span className="text-[#6E7485]">cgpa</span>
                  <span className="text-right text-[#E2C799]">{education.cgpa}</span>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/[0.05] pb-3">
                  <span className="text-[#6E7485]">core_stack</span>
                  <span className="text-right text-[#F4F4F6]">
                    Java · C/C++ · JS · MySQL
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#6E7485]">focus</span>
                  <span className="text-right text-[#A1A6B3]">
                    Full-Stack Engineering
                  </span>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-white/[0.06] bg-[#070709]/70 px-4 py-3 flex items-center justify-between">
                <span className="font-mono-tech text-[11px] text-[#6E7485]">
                  portfolio.status
                </span>
                <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] text-[#E2C799]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E2C799]" />
                  Active Learning & Building
                </span>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="hidden lg:flex justify-center mt-14"
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#6E7485] hover:text-[#E2C799] transition-colors"
          >
            <span>Scroll</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
