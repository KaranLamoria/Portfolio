"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { useEffect, useMemo, useState } from "react";
import { ActionLink } from "@/components/ui/MagneticButton";
import { portfolioData } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn, withBasePath } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const sectionIds = useMemo(
    () => portfolioData.navItems.map((item) => item.id),
    []
  );
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const resumeHref = withBasePath(portfolioData.personal.resumePath);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-4">
      <nav
        aria-label="Primary Navigation"
        className={cn(
          "mx-auto max-w-6xl rounded-2xl transition-all duration-300",
          scrolled
            ? "glass-panel shadow-[0_12px_40px_rgba(0,0,0,0.45)] px-4 sm:px-5 py-2.5"
            : "bg-transparent border border-transparent px-2 sm:px-3 py-3"
        )}
      >
        <div className="flex items-center justify-between gap-4">
          <a
            href="#hero"
            className="group inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C799]/70 rounded-lg py-1"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2C799]/35 bg-[#12141A] font-display text-sm font-semibold tracking-tight text-[#E2C799] transition-colors group-hover:border-[#E2C799]/70">
              {portfolioData.personal.monogram}
            </span>
            <span className="hidden sm:inline-block font-display text-sm font-medium tracking-tight text-[#F4F4F6]">
              {portfolioData.personal.shortName}
            </span>
          </a>

          <ul className="hidden lg:flex items-center gap-1 rounded-full border border-white/[0.06] bg-white/[0.02] p-1">
            {portfolioData.navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={cn(
                      "relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                      isActive
                        ? "text-[#F4F4F6]"
                        : "text-[#A1A6B3] hover:text-[#F4F4F6]"
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-white/[0.08] border border-white/[0.08]"
                      />
                    ) : null}
                    <span className="relative z-10 font-mono-tech text-[10px] text-[#E2C799]/80">
                      {item.index}
                    </span>
                    <span className="relative z-10">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2.5">
            <ActionLink
              href={resumeHref}
              download={portfolioData.personal.resumeFileName}
              variant="secondary"
              className="hidden sm:inline-flex px-4 py-2 text-xs"
              title={portfolioData.personal.resumeNote}
            >
              <Download className="h-3.5 w-3.5 text-[#E2C799]" />
              <span>Resume</span>
            </ActionLink>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#F4F4F6] hover:border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C799]/70"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden"
            >
              <div className="mt-3 pt-3 border-t border-white/[0.08] flex flex-col gap-1.5">
                {portfolioData.navItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors",
                      activeSection === item.id
                        ? "bg-white/[0.08] text-[#F4F4F6]"
                        : "text-[#A1A6B3] hover:bg-white/[0.04] hover:text-[#F4F4F6]"
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono-tech text-xs text-[#E2C799]/80">
                      {item.index}
                    </span>
                  </a>
                ))}

                <div className="mt-2 pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 pb-1">
                  <div className="flex items-center gap-2">
                    <a
                      href={portfolioData.social.github.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#A1A6B3] hover:text-[#F4F4F6]"
                    >
                      <GithubIcon className="h-4 w-4" />
                    </a>
                    <a
                      href={portfolioData.social.linkedin.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#A1A6B3] hover:text-[#F4F4F6]"
                    >
                      <LinkedinIcon className="h-4 w-4" />
                    </a>
                  </div>

                  <ActionLink
                    href={resumeHref}
                    download={portfolioData.personal.resumeFileName}
                    variant="primary"
                    className="px-4 py-2 text-xs"
                    onClick={() => setMobileOpen(false)}
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Resume</span>
                  </ActionLink>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </nav>
    </header>
  );
}
