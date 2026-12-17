# Karan Rajesh Lamoria — Developer Portfolio

Personal developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**, configured for static export and deployment on **GitHub Pages**.

## Tech Stack

- **Framework:** Next.js (App Router, Static Export)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Deployment:** GitHub Pages via GitHub Actions

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Static Production Build

```bash
npm run build
```

This generates the static site inside the `out/` directory.

By default, production builds use `/karan-portfolio` as `basePath` for GitHub Pages project hosting (`https://karanlamoria.github.io/karan-portfolio/`). To build for a user/organization root site (`KaranLamoria.github.io`), set `NEXT_PUBLIC_BASE_PATH=""` before building.

## Project Structure

```text
src/
  app/          # App Router layout, global styles, root page
  components/   # Navbar, Footer, and reusable UI primitives
  sections/     # Hero, About, Skills, Projects, Education, Contact
  data/         # Centralized portfolio data (src/data/portfolio.ts)
  hooks/        # Custom React hooks
  lib/          # Shared utilities and basePath helpers
public/
  images/       # Static imagery
  icons/        # Static icons
  resume/       # Resume PDF
```

## Updating Content

All personal details, education info, technical skills, projects, and social links are centralized in `src/data/portfolio.ts`.
