"use client";

import {
  ArrowUpRight,
  Check,
  Copy,
  Info,
  Mail,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { type FormEvent, useState } from "react";
import { ActionButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { portfolioData } from "@/data/portfolio";

export function ContactSection() {
  const { contact, personal, social } = portfolioData;

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [previewSubmitted, setPreviewSubmitted] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(personal.emailPlaceholder);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setPreviewSubmitted(true);
  }

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 px-4 sm:px-6 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={contact.eyebrow}
          heading={contact.heading}
          note={contact.description}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <Reveal className="lg:col-span-5 space-y-5">
            <SpotlightCard className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E2C799]">
                    <Mail className="h-3.5 w-3.5" />
                    Email (Placeholder)
                  </span>
                  <p className="mt-2 font-mono-tech text-sm sm:text-base text-[#F4F4F6] break-all">
                    {personal.emailPlaceholder}
                  </p>
                  <p className="mt-1 text-xs text-[#6E7485]">{personal.emailNote}</p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy placeholder email"
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-xs text-[#A1A6B3] hover:text-[#F4F4F6] hover:border-white/20 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#E2C799]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </SpotlightCard>

            <a
              href={social.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <SpotlightCard className="p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#E2C799] group-hover:border-[#E2C799]/40 transition-colors">
                      <LinkedinIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display text-base font-semibold text-[#F4F4F6]">
                        {social.linkedin.label}
                      </p>
                      <p className="font-mono-tech text-xs text-[#A1A6B3]">
                        {social.linkedin.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#6E7485] group-hover:text-[#E2C799] transition-colors" />
                </div>
              </SpotlightCard>
            </a>

            <a
              href={social.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <SpotlightCard className="p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#E2C799] group-hover:border-[#E2C799]/40 transition-colors">
                      <GithubIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display text-base font-semibold text-[#F4F4F6]">
                        {social.github.label}
                      </p>
                      <p className="font-mono-tech text-xs text-[#A1A6B3]">
                        {social.github.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#6E7485] group-hover:text-[#E2C799] transition-colors" />
                </div>
              </SpotlightCard>
            </a>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <SpotlightCard className="p-6 sm:p-8">
              <div className="mb-6 flex items-start gap-3 rounded-xl border border-[#7DD3FC]/20 bg-[#7DD3FC]/[0.05] px-4 py-3 text-xs text-[#A1A6B3] leading-relaxed">
                <Info className="h-4 w-4 shrink-0 text-[#7DD3FC] mt-0.5" />
                <span>{contact.formNotice}</span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono-tech text-xs uppercase tracking-wider text-[#A1A6B3] mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setPreviewSubmitted(false);
                      }}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/10 bg-[#070709]/80 px-4 py-3 text-sm text-[#F4F4F6] placeholder:text-[#6E7485] focus:border-[#E2C799]/60 focus:outline-none focus:ring-1 focus:ring-[#E2C799]/40 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono-tech text-xs uppercase tracking-wider text-[#A1A6B3] mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setPreviewSubmitted(false);
                      }}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/10 bg-[#070709]/80 px-4 py-3 text-sm text-[#F4F4F6] placeholder:text-[#6E7485] focus:border-[#E2C799]/60 focus:outline-none focus:ring-1 focus:ring-[#E2C799]/40 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono-tech text-xs uppercase tracking-wider text-[#A1A6B3] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setPreviewSubmitted(false);
                    }}
                    placeholder="Write a message..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#070709]/80 px-4 py-3 text-sm text-[#F4F4F6] placeholder:text-[#6E7485] focus:border-[#E2C799]/60 focus:outline-none focus:ring-1 focus:ring-[#E2C799]/40 transition-colors"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <ActionButton type="submit" variant="primary" className="px-6 py-3">
                    <Send className="h-4 w-4" />
                    <span>Preview Message</span>
                  </ActionButton>

                  {previewSubmitted ? (
                    <p
                      role="status"
                      className="font-mono-tech text-xs text-[#E2C799]"
                    >
                      Draft validated locally (no backend connected). Please connect via LinkedIn or GitHub.
                    </p>
                  ) : null}
                </div>
              </form>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
