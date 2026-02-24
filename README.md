# Digital Solution Group - NextJs

This is the frontend repository for the Digital Solution Group website. It serves as a corporate web presence featuring thought-leadership content, industry articles, product/solution showcases, and client engagement tools.

---

## Table of Contents

- [Business Context](#business-context)
- [Architecture Overview](#architecture-overview)
- [Page Structure & Routing](#page-structure--routing)
- [Section Builder](#section-builder)
- [Content Management Workflow](#content-management-workflow)
- [Content Freshness & Revalidation](#content-freshness--revalidation)
- [Live Preview System](#live-preview-system)
- [Forms & Lead Capture](#forms--lead-capture)
- [SEO & Discoverability](#seo--discoverability)
- [Component Architecture](#component-architecture)
- [Styling Philosophy](#styling-philosophy)
- [Environment & Deployment](#environment--deployment)
- [Development Tooling](#development-tooling)
- [Directory Map](#directory-map)

---

## Business Context

Digital Solution Group (DSG) is a consultancy/solutions company. The website serves two core business purposes:

1. **Thought Leadership** - Publishing original articles ("Inside the Mind") and curated industry content ("Potpourri", "Featured Articles") to establish domain authority and attract inbound traffic.
2. **Lead Generation** - Driving prospective clients toward contact and newsletter subscription through calls-to-action placed throughout the site.

The site is designed so that **marketing and content teams can manage all content, pages, and site structure independently** through Sanity CMS, without requiring developer involvement for routine content updates.

---

## Architecture Overview

The system follows a **headless CMS architecture**:

- **Sanity Studio** (separate repo) is where content editors create and manage all site content.
- **This Next.js app** consumes that content at build/request time and renders the public-facing website.
- **Sanity webhooks** notify this app when content changes, triggering targeted page rebuilds.

This decoupling means the frontend and CMS evolve independently. Content editors never touch code, and developers never need to manually update content.

### Tech Stack

| Layer     | Technology                  | Purpose                                                |
| --------- | --------------------------- | ------------------------------------------------------ |
| Framework | Next.js 14 (App Router)     | Server rendering, routing, API routes                  |
| Language  | TypeScript (strict mode)    | Type safety across the entire codebase                 |
| CMS       | Sanity                      | Content management with GROQ queries                   |
| Styling   | Tailwind CSS + shadcn/ui    | Utility-first CSS with accessible component primitives |
| Forms     | Server Actions + nodemailer | Secure form processing without a separate backend      |
| Security  | Google reCAPTCHA v3         | Bot protection on all public forms                     |
| Analytics | Google Analytics 4          | Usage tracking                                         |
| Hosting   | Vercel                      | Next.js-optimized deployment                           |

---

## Page Structure & Routing

Every page in the app follows a consistent structure: **Hero + Sections + SEO metadata**.

| Route                   | Purpose                                    | Dynamic?         |
| ----------------------- | ------------------------------------------ | ---------------- |
| `/`                     | Home page                                  | No               |
| `/contact-us`           | Contact form and company information       | No               |
| `/featured-articles`    | Featured articles listing                  | No               |
| `/inside-the-mind`      | Thought-leadership article listing         | No               |
| `/inside-the-mind/[id]` | Individual article detail                  | Yes (slug-based) |
| `/potpourri`            | Curated articles listing                   | No               |
| `/potpourri/[id]`       | Individual article detail                  | Yes (slug-based) |
| `/[id]`                 | General-purpose pages (about, legal, etc.) | Yes (slug-based) |

The route group `(home)` isolates the home page, while `(layout)` wraps all pages with the shared header and footer. This separation exists because the layout (header/footer) is itself fetched from Sanity and has its own caching and revalidation lifecycle.

---

## Section Builder

The most important architectural decision in this codebase is the **Section Builder** — a system that allows content editors to compose pages from reusable content blocks without developer intervention.

### Why it exists

Without this builder, adding a new section to a page would require a code change: a developer would need to write a component, wire up the data, and deploy. The builder pattern eliminates that bottleneck by making page composition a content concern, not a code concern.

### How it works conceptually

1. **In Sanity**, each page document contains an ordered array of section references. The content editor picks which sections appear on a page and in what order.
2. **In this app**, a dispatcher component (`SectionBuilder`) receives that array and maps each item's `_type` to the correct builder component using a switch statement.
3. **Each builder component** transforms CMS-shaped data into the props its presentational component expects, isolating CMS concerns from UI concerns.

### The three layers

Every buildable section is organized into three layers:

| Layer                            | Responsibility                                                                                                       |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| **Builder** (`builder/`)         | Transforms Sanity data into component props. Contains the GROQ fragment, the CMS interface, and the preview wrapper. |
| **Component** (root `index.tsx`) | Pure presentational component. Receives clean props, knows nothing about Sanity.                                     |
| **Sub-components** (optional)    | Smaller pieces like carousel items, pagination dots, or card variants.                                               |

This separation means presentational components can be developed in Storybook with mock data, independent of CMS availability.

---

## Content Management Workflow

### How content gets from Sanity to the website

1. Content editors create/edit documents in Sanity Studio.
2. They compose pages by selecting a hero and adding sections in the desired order.
3. They fill in SEO metadata (title, description, OG image, robots directives).
4. On publish, a Sanity webhook fires to the app's `/api/revalidate/sanity` endpoint.
5. The app identifies which pages are affected and rebuilds only those pages.
6. The updated content is live within seconds.

### GROQ query composition

Data fetching uses **composable GROQ fragments** — small, reusable query pieces stored alongside each section. A page query is assembled by importing and combining fragments for its hero, sections, and SEO data.

This approach means adding a new section type to the CMS only requires writing a new fragment and builder — existing queries don't need modification.

---

## Content Freshness & Revalidation

The app uses **Incremental Static Regeneration (ISR)** with two complementary strategies:

### Time-based revalidation

Every page has a default revalidation window of **3600 seconds (1 hour)**. If no webhook fires, pages will still refresh periodically.

### Webhook-based (on-demand) revalidation

When content is published in Sanity, a webhook triggers immediate revalidation:

- **Page-level documents** (homePage, contactUsPage, etc.) → the specific route is revalidated.
- **Global documents** (header, footer, globalSettings) → a cache tag is invalidated, which refreshes all pages that depend on shared layout/settings data.
- **Section documents** (richTextSection, ctaSection, etc.) → the app performs a reverse-reference lookup to find which pages include that section, then revalidates each of those pages recursively.

The recursive revalidation for sections is the key design decision here. Since sections are standalone documents in Sanity (referenced by pages, not embedded), changing a section wouldn't otherwise invalidate the pages that use it. The reverse-reference lookup solves this.

### Preview mode

During preview, **all caching is disabled** (`revalidate: 0`) and draft content is fetched using an authenticated token. This gives editors a real-time preview of unpublished changes.

---

## Live Preview System

Content editors can preview unpublished changes in real-time:

1. Sanity Studio opens a preview URL with a secret token.
2. The app's `/api/enable-draft` endpoint validates the token and activates Next.js draft mode.
3. In draft mode, the `sanityFetch` wrapper switches to the `previewDrafts` perspective, fetching unpublished content.
4. `LiveQuery` components wrap each page, enabling hot-reloading of content as editors type.
5. Editors can exit preview via `/api/disable-draft`, which clears draft mode and redirects back.

This setup means editors see exactly what will be published — same layout, same styling, same component rendering — just with draft content.

---

## Forms & Lead Capture

### Contact Form

The contact form is a critical business feature — it's how prospective clients reach DSG.

- Fields: first name, last name, email, and comment.
- **Client-side validation** runs first to give immediate feedback.
- A **reCAPTCHA v3 token** is generated silently (no checkbox challenge) and sent with the form.
- The form submits via a **Next.js Server Action**, keeping the processing logic server-side.
- The server validates the reCAPTCHA token against Google, then sends the submission as an email via SMTP.
- Emails are sent to the primary business recipient with a CC for tracking.
- Success/failure feedback is shown via toast notifications.

### Newsletter Form

A simpler single-field email form following the same reCAPTCHA + Server Action pattern. Used within the `newsletterSection` page builder block.

### Why Server Actions instead of API routes?

Server Actions keep form processing co-located with the form component, eliminate the need for separate API endpoint files, and automatically handle the request/response lifecycle. They also prevent exposing form handling logic to the client bundle.

---

## SEO & Discoverability

SEO is managed through a combination of CMS-driven metadata and automated generation:

### Per-page metadata (from Sanity)

Every page document in Sanity includes SEO fields: title, description, slug, Open Graph data, keywords, and robots directives (index, follow, snippet, imageindex toggles). The `extractMetadata` utility transforms this into Next.js's `Metadata` object.

### Automated SEO assets

- **Sitemap** (`/sitemap.xml`) — auto-generated from all published pages and articles.
- **Robots** (`/robots.txt`) — programmatically generated.
- **OG Images** (`/api/default-og-image`) — dynamically generated using Next.js `ImageResponse` when a page doesn't have a custom OG image in Sanity.
- **Canonical URLs** — supported per page, with optional redirect (301) configuration.
- **Schema Markup** — JSON-LD structured data can be attached to any page via Sanity, injected as `<script type="application/ld+json">`.

### Why SEO lives in the CMS

Marketing teams need to iterate on titles, descriptions, and keywords without waiting for deploys. By making SEO a content concern, changes go live through the same publish-and-revalidate workflow as any other content update.

---

## Component Architecture

Components are organized by **function**, not by page:

| Directory                   | Contains                                             | Purpose                                                          |
| --------------------------- | ---------------------------------------------------- | ---------------------------------------------------------------- |
| `components/ui/`            | Button, Dialog, Select, Sheet, etc.                  | shadcn/ui primitives — low-level, accessible building blocks     |
| `components/inputs/`        | InputControl, TextareaControl, CheckboxControl, etc. | Form controls with built-in label, error, and validation support |
| `components/forms/`         | ContactForm, NewsletterForm                          | Complete form experiences with actions and validation            |
| `components/cards/`         | Primary, Secondary, Tertiary                         | Card layout variants used across article lists and grids         |
| `components/carousel/`      | Carousel with pagination and navigation              | Keen-slider powered, used by slider section builders             |
| `components/portable-text/` | PortableText renderer                                | Transforms Sanity's rich text format into React components       |
| `components/typography/`    | Typography                                           | Consistent text sizing and weight across the site                |
| `buildable-sections/`       | Section builders                                     | CMS-driven page sections (see Builder Pattern above)             |
| `buildable-heroes/`         | Hero builders                                        | CMS-driven hero sections                                         |

### Why shadcn/ui?

shadcn/ui provides accessible component primitives (built on Radix UI) that are **copied into the project** rather than installed as a dependency. This means full control over the source — components can be customized without fighting a library's API or waiting for upstream fixes. The trade-off is manual updates, but for a site of this scale, customization flexibility outweighs the maintenance cost.

---

## Styling Philosophy

- **Tailwind CSS** is the sole styling approach — no CSS modules, no styled-components.
- **CVA (Class Variance Authority)** manages component variants (e.g., button sizes, card styles) in a type-safe way.
- **`cn()` utility** (clsx + tailwind-merge) is used everywhere to compose and deduplicate class names.
- **Custom design tokens** are defined in `tailwind.config.ts`: brand colors (primary light/dark), gradients, border radii, and font sizes that map to the design system.
- **Raleway** is the primary font, loaded via `next/font` with `display: optional` to avoid layout shift.
- **Responsive breakpoints** follow a mobile-first approach with custom breakpoints at sm(639px), md(767px), lg(1023px), xl(1279px), and 2xl(1399px).

---

## Environment & Deployment

### Required environment variables

| Variable                         | Purpose                                            |
| -------------------------------- | -------------------------------------------------- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`  | Sanity project identifier                          |
| `NEXT_PUBLIC_SANITY_DATASET`     | Sanity dataset (e.g., `development`, `production`) |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Sanity API version date                            |
| `SANITY_API_READ_TOKEN`          | Server-side token for reading draft content        |
| `SANITY_PREVIEW_ACCESS_TOKEN`    | Secret for validating preview mode requests        |
| `SANITY_REVALIDATE_SECRET`       | Secret for validating webhook signatures           |
| `NEXT_PUBLIC_VERCEL_URL`         | Base URL for OG image and canonical URL generation |
| `SENDER_EMAIL_ADDRESS`           | Gmail address used to send form submissions        |
| `SENDER_EMAIL_PASS`              | Gmail app-specific password                        |
| `RECEIVER_EMAIL_ADDRESS`         | Primary recipient for contact form emails          |
| `CC_EMAIL_ADDRESS`               | CC recipient for contact form emails               |
| `NEXT_PUBLIC_G_ANALYTICS_TAG`    | Google Analytics 4 measurement ID                  |
| `NEXT_PUBLIC_CAPTCHA_SITE_KEY`   | reCAPTCHA v3 client-side site key                  |
| `CAPTCHA_SECRET_KEY`             | reCAPTCHA v3 server-side secret key                |

See `.env.sample` for the template.
See `Environment Variables` on Vercel to get the latest values

### Deployment

The app is deployed on **Vercel** with automatic deployments on push. The build clears the `.next` cache before building to ensure clean output. Image optimization is configured to allow remote images from `cdn.sanity.io`.

---

## Development Tooling

| Tool                | Purpose                                                           |
| ------------------- | ----------------------------------------------------------------- |
| **Storybook**       | Develop and test components in isolation, independent of CMS data |
| **Chromatic**       | Visual regression testing for Storybook stories                   |
| **Husky**           | Pre-commit hooks for formatting and lint checks                   |
| **Prettier**        | Code formatting with Tailwind class sorting plugin                |
| **ESLint**          | Code quality enforcement (Next.js ruleset)                        |
| **Bundle Analyzer** | Inspect production bundle sizes via `ANALYZE=true npm run build`  |

### Key commands

| Command                | Purpose                                  |
| ---------------------- | ---------------------------------------- |
| `npm run dev`          | Start local development server           |
| `npm run build`        | Production build (clears cache first)    |
| `npm run storybook`    | Start Storybook on port 6006             |
| `npm run lint`         | Run ESLint                               |
| `npm run format:check` | Check formatting without modifying files |
| `npm run format:fix`   | Auto-fix formatting issues               |
| `npm run tsc`          | Run TypeScript compiler checks           |
| `npm run analyze`      | Build with bundle analysis enabled       |

---

## Directory Map

```
app/                          # Next.js App Router pages and API routes
  (home)/                     # Home page (route group)
  (layout)/                   # Shared header/footer wrapper
  inside-the-mind/            # Thought-leadership articles (list + detail)
  potpourri/                  # Curated articles (list + detail)
  featured-articles/          # Featured articles listing
  contact-us/                 # Contact page with form
  [id]/                       # General-purpose dynamic pages
  api/                        # Revalidation webhooks, preview mode, OG images

buildable-sections/           # CMS-composable page sections (builder pattern)
buildable-heroes/             # CMS-composable hero sections (builder pattern)

components/                   # Reusable UI components
  ui/                         # shadcn/ui primitives
  inputs/                     # Form input controls
  forms/                      # Complete form components
  cards/                      # Card layout variants
  carousel/                   # Slider/carousel component
  portable-text/              # Sanity rich text renderer

backend/
  sanity/                     # Sanity client, fetch wrapper, image builder
    fragments/                # Reusable GROQ query fragments and interfaces

lib/                          # Utilities (routes, SEO, email, reCAPTCHA, helpers)
hooks/                        # Custom React hooks
fonts/                        # Font configuration (Raleway)
scripts/                      # Analytics and build scripts
public/                       # Static assets
```
