"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const { personal, social, footer } = portfolioData;

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#070709] py-12 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <span className="font-display text-sm font-semibold text-[#E2C799]">
              {personal.monogram}.
            </span>
            <span className="font-display text-sm font-medium text-[#F4F4F6]">
              {personal.name}
            </span>
          </div>
          <p className="text-xs text-[#6E7485]">{footer.copyright}</p>
          <p className="font-mono-tech text-[11px] text-[#6E7485]">
            {footer.builtWith}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={social.github.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#A1A6B3] hover:text-[#F4F4F6] hover:border-[#E2C799]/40 transition-colors"
          >
            <GithubIcon className="h-4 w-4" />
          </a>

          <a
            href={social.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#A1A6B3] hover:text-[#F4F4F6] hover:border-[#E2C799]/40 transition-colors"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>

          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            aria-label="Back to top"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 font-mono-tech text-xs text-[#F4F4F6] hover:border-[#E2C799]/50 transition-colors cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#E2C799]" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
