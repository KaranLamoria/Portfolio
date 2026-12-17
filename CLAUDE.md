# CLAUDE.md — Project Architecture & Engineering Conventions

## Project Overview
Personal developer portfolio for **Karan Rajesh Lamoria**, built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**, configured for static export (`output: 'export'`) and **GitHub Pages** deployment.

## Key Commands
> **Note (Windows PowerShell):** If PowerShell execution policy blocks `npm.ps1`, run `npm.cmd` and `npx.cmd`.

- `npm.cmd run dev` — Start local development server (`basePath` is `""` in development).
- `npm.cmd run build` — Build static export into `out/` (uses `NEXT_PUBLIC_BASE_PATH` or `/karan-portfolio` in production).
- `npm.cmd run lint` — Run ESLint checks.

## Architecture & Directory Structure
```text
src/
  app/
    globals.css         # Theme tokens, dark palette, custom utilities, reduced-motion defaults
    layout.tsx          # Root metadata, Google Fonts (Space Grotesk, Inter, JetBrains Mono), dark shell
    page.tsx            # Main portfolio composition assembling all sections
  components/
    ui/                 # Reusable UI primitives (SpotlightCard, MagneticButton, SectionHeader, Reveal, etc.)
    Navbar.tsx          # Responsive sticky/floating navigation bar + mobile drawer
    Footer.tsx          # Footer with social links and back-to-top action
  sections/
    HeroSection.tsx
    AboutSection.tsx
    SkillsSection.tsx
    ProjectsSection.tsx
    EducationSection.tsx
    ContactSection.tsx
  data/
    portfolio.ts        # Single source of truth for all personal info, skills, projects, education, links
  hooks/
    useActiveSection.ts # Scroll-spy / active nav tracking
    useReducedMotionSafe.ts
  lib/
    utils.ts            # Class merging (`cn`) and `withBasePath` helper for GitHub Pages assets
public/
  images/               # Static images (if added)
  icons/                # Static icons / favicons
  resume/               # Resume PDF (currently placeholder)
```

## Coding & Content Conventions
1. **Centralized Data:** All personal details, education, skills, projects, and social links live in `src/data/portfolio.ts`. Update data there rather than hardcoding text inside components.
2. **Data Integrity:** Never invent achievements, work experience, certifications, statistics, or skill proficiency percentages. Keep placeholders clearly marked where details are pending.
3. **Static Export Compatibility:**
   - Do NOT use Next.js API routes, Server Actions, `headers()`, `cookies()`, or dynamic server rendering.
   - `next.config.ts` uses `output: 'export'`, `images: { unoptimized: true }`, and `trailingSlash: true`.
   - Use `withBasePath()` from `src/lib/utils.ts` for any direct URL references to files in `public/` (e.g., `/resume/...`).
   - Standard `<Link href="#section">` or `<a href="#section">` works seamlessly under `basePath`.
4. **Animations & Accessibility:**
   - Wrap motion components or use Framer Motion `MotionConfig reducedMotion="user"` at the app/client root so OS reduced-motion preferences are always respected.
   - Keep animations GPU-composited (`transform`, `opacity`), concise, and purposeful.
5. **Version Control Safety:**
   - Never commit `.env*`, secrets, `node_modules/`, `.next/`, or `out/`.
   - Primary branch: `main`.
