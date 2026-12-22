# Ashish Ranjan — Portfolio

Personal portfolio website for **Ashish Ranjan** (Software Engineer II), showcasing experience in distributed systems, platform engineering, and cloud-native backend development.

## Live Demo

**Live URL:** https://portfolio-eight-roan-78shoieaiy.vercel.app/
<!-- Replace the URL above with the deployed portfolio link. -->

## Overview

This is a single-page portfolio built with the Next.js App Router. It highlights professional experience, platform engineering initiatives, technical skills, certifications, education, and includes a contact form.

### Sections

- **Hero** — Intro, role positioning, resume download, and key impact metrics
- **Current Focus** — Active platform initiatives
- **Engineering Impact** — Metrics/outcomes
- **About** — Professional summary and core expertise areas
- **Experience** — Work history and key achievements
- **Technical Expertise** — Skills grouped by domain
- **Tech Stack** — Terminal-style stack snapshot
- **Platform Engineering Initiatives** — Project/initiative cards with impact and architecture highlights
- **Certifications**
- **Education**
- **Contact** — Contact details, social links, and email form

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **UI:** React 19, Tailwind CSS v4
- **Animation:** Framer Motion
- **Icons:** Lucide React, React Icons
- **UI Primitives:** Radix UI / shadcn-style components
- **Email:** [Resend](https://resend.com/) (contact form API route)

## Getting Started

### Prerequisites

- Node.js 20+ (recommended)
- npm (or pnpm/yarn/bun)

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env.local` file in the project root:

```bash
RESEND_API_KEY=your_resend_api_key
```

This is required for the contact form (`POST /api/contact`) to send emails.

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

```bash
npm run dev     # Start local development server
npm run build   # Create production build
npm run start   # Start production server
npm run lint    # Run ESLint
```

## Project Structure

```text
app/                  # Next.js App Router pages, layout, styles, API routes
  api/contact/        # Contact form email endpoint (Resend)
components/           # UI sections and reusable components
  hero/               # Hero section + animated background layers
  about/              # About and expertise cards
  experience/         # Experience timeline
  projects/           # Project/initiative cards
  contact/            # Contact section and form
  ui/                 # Shared UI primitives
data/                 # Portfolio content (experience, projects, skills, etc.)
lib/                  # Utilities and motion variants
public/               # Static assets (resume PDF, logos, icons)
```

## Content Updates

Most portfolio content is data-driven and can be updated in the `data/` directory:

- `data/experience.ts` — roles, achievements, technologies
- `data/projects.ts` — platform initiatives/projects
- `data/skills.ts` — skill categories
- `data/metrics.ts` — impact metrics
- `data/education.ts` — education details
- `data/certifications.ts` — certifications
- `data/expertise.ts` — about/expertise cards

## Deployment

Deploy on any platform that supports Next.js (e.g. [Vercel](https://vercel.com/)).

Before deploying, make sure to:

1. Set `RESEND_API_KEY` in your hosting environment.
2. Replace the **Live URL** placeholder at the top of this README with the deployed link.
3. Verify contact form delivery and resume/social links.
