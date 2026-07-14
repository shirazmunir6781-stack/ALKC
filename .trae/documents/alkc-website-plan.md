# ALKC Website Plan

## Summary

Build a premium, modern, mobile-first website for **Al Khazna Carpentry (ALKC)** that positions the business as a trusted, high-end custom carpentry workshop in Abu Dhabi. The website must support:

- strong local SEO
- excellent Core Web Vitals
- premium visual storytelling through existing project photography
- structured service discovery
- a curated Projects page
- a filterable Gallery
- a quote-request form with optional image uploads
- future expansion into a full admin-driven business platform

The final recommendation is to use **Next.js with the App Router** as the primary framework rather than a purely static brochure-site stack. This is the best fit because it supports:

- SEO-friendly rendering through SSG, SSR, and ISR
- high performance with modern React Server Components
- strong image optimization
- route-level metadata and structured data
- server-side form handling
- future admin dashboard integration without major architectural change

## Current State Analysis

### Existing Project Assets

The current directory at `c:\Users\shira\Downloads\ALKC` contains organized media assets but no existing website code, framework files, or source structure.

Observed folders:

- `Logo/`
- `Workshop/`
- `Doors/`
- `Peragola/`
- `Cabnit/`
- `wardrobe/`
- `TV/`
- `Majlis/`
- `Wall/`
- `Meeting Table/`
- `hero section/`

### Grounded Findings

- There is **no existing codebase** yet:
  - no `package.json`
  - no source directory
  - no framework files
- The current repository is effectively an **asset library**.
- Several folder names should be normalized in the codebase:
  - `Peragola` -> `pergolas`
  - `Cabnit` -> `cabinets`
  - `wardrobe` -> `wardrobes`
  - `TV` -> `tv-walls`
  - `Wall` -> `wall-cladding`
  - `Meeting Table` -> `meeting-tables`
  - `hero section` -> `hero`
- Existing filenames are not SEO-friendly and should be renamed during asset processing.

### User Decisions Already Locked

- Launch language: **English only**
- Contact flow: **email-based quote requests**
- Quote form includes **optional customer photo uploads**
- Include a separate **Projects** page
- Use **sample project data** initially
- Use **multiple sample testimonials** initially
- Owner and team visuals may use **placeholders**

## Tech Stack Analysis

### Options Considered

#### Astro

Pros:

- excellent static performance
- excellent for pure brochure sites
- low JavaScript by default

Cons for this project:

- weaker fit once the product evolves into a connected website plus admin system
- would likely require more architectural adjustment later for dashboard, auth, storage, and business workflows

#### Next.js App Router

Pros:

- hybrid rendering:
  - SSG for static marketing pages
  - SSR when required
  - ISR for future refreshable content
- strong SEO support
- first-class image optimization
- route handlers for form processing
- easy future path for auth, dashboard routes, and database-backed features
- strong ecosystem and long-term maintainability

Cons:

- heavier than Astro for a pure brochure site
- needs discipline to avoid unnecessary client-side code

#### Remix

Pros:

- strong server-first model
- very good form handling

Cons:

- less aligned than Next.js for this combined marketing-site-plus-future-admin direction
- smaller ecosystem for this exact use case

### Final Recommendation

Choose **Next.js 15+ with App Router and TypeScript**.

This is the most appropriate stack because it serves the current public website requirements and the future admin/dashboard roadmap with the least rework.

## Assumptions & Decisions

### Product Direction

- Audience:
  - homeowners
  - villa owners
  - offices
  - developers
  - commercial clients
  - high-intent local customers in Abu Dhabi and the UAE
- Site type:
  - premium marketing site now
  - future operations platform later
- Conversion strategy:
  - WhatsApp remains the fastest CTA
  - the website form works as a quote-request funnel
- Content strategy:
  - launch with sample projects and sample testimonials where final content is not yet available

### Recommended Stack

- **Framework:** `Next.js 15+` with `TypeScript`
  - Why: best blend of SEO, performance, SSR/SSG/ISR flexibility, and future scalability.
- **Styling:** `Tailwind CSS v4`
  - Why: fast implementation, token-driven design, and easy reuse when an admin dashboard is added later.
- **Rendering model:** server-first React with selective client components
  - Why: keeps the site fast while still supporting interactivity.
- **Backend foundation:** `Supabase`
  - Use in this phase:
    - `Storage` only for optional quote-image uploads
  - Reserved for future phases:
    - `PostgreSQL`
    - `Auth`
  - Why: one platform can support the current site now and future digitization later.
- **Validation layer:** `Zod`
  - Why: strong typing and safe form validation without prematurely introducing database tooling.
- **ORM:** defer `Drizzle ORM` until the first real database table exists
  - Why: no database tables are needed in the current phase.
- **Email delivery:** `Resend`
  - Why: reliable quote notifications and clean developer workflow.
- **Deployment:** `Vercel`
  - Why: best operational fit for Next.js, image optimization, edge CDN, preview deploys, and analytics.
- **Monitoring:** `Vercel Analytics`, `Vercel Speed Insights`, optional `Sentry`
  - Why: supports measurable SEO and performance optimization.

### Future Dashboard Readiness

The website architecture should be created so a future admin system can be added without rewriting the public site. The core separation should be:

- presentation components
- content/data models
- repository/data access layer
- validation schemas
- upload handling
- API or route handlers

This supports future modules such as:

- quote management
- client records
- project and job tracking
- invoicing and payments
- materials and inventory tracking
- team scheduling
- project, gallery, service, and testimonial CMS tools

### Current Phase Boundaries

Build only the **public marketing website** in this phase.

Explicitly include now:

- public marketing pages
- local typed content files accessed through repositories
- SEO infrastructure
- quote form validation
- Resend email delivery
- optional Supabase Storage uploads for quote images

Explicitly defer:

- admin dashboard UI
- database tables
- Supabase Auth
- Drizzle ORM setup
- CRM or lead database persistence
- invoicing, inventory, scheduling, or job tracking modules

## Proposed Changes

### Repository Structure

Use a monorepo-ready structure from the beginning so the future admin application can fit cleanly beside the website.

```text
ALKC/
  .trae/
    documents/
      alkc-website-plan.md
  apps/
    web/
      public/
        favicon/
      src/
        app/
          (marketing)/
            page.tsx
            about/page.tsx
            services/page.tsx
            projects/page.tsx
            gallery/page.tsx
            contact/page.tsx
          api/
            quote/route.ts
          layout.tsx
          not-found.tsx
          robots.ts
          sitemap.ts
        components/
          layout/
            SiteHeader.tsx
            SiteFooter.tsx
            MobileMenu.tsx
            FloatingWhatsAppButton.tsx
          sections/
            HeroSection.tsx
            ServicesPreview.tsx
            FeaturedProjects.tsx
            AboutTeaser.tsx
            StatsBand.tsx
            TestimonialsSection.tsx
            OwnerSpotlight.tsx
            TeamPlaceholderSection.tsx
            WorkshopGallery.tsx
            ServiceListSection.tsx
            ProjectsShowcaseSection.tsx
            GalleryFilter.tsx
            ContactInfoSection.tsx
            QuoteRequestIntro.tsx
            QuoteRequestForm.tsx
            MapEmbed.tsx
          ui/
            SectionHeading.tsx
            GoldDivider.tsx
            PrimaryButton.tsx
            SecondaryButton.tsx
            ServiceCard.tsx
            ProjectCard.tsx
            GalleryCard.tsx
            TestimonialCard.tsx
            StatCard.tsx
        content/
          site.ts
          services.ts
          projects.ts
          testimonials.ts
          gallery.ts
        lib/
          seo/
            metadata.ts
            schema.ts
          data/
            repositories/
              services.ts
              projects.ts
              testimonials.ts
              gallery.ts
              quotes.ts
          forms/
            quote-schema.ts
          media/
            alt-text.ts
            filenames.ts
            image-map.ts
          supabase/
            client.ts
            server.ts
        styles/
          globals.css
          tokens.css
      next.config.ts
      package.json
      tsconfig.json
  packages/
    ui/
    config/
    types/
  README.md
```

### Why This Structure

- `apps/web` supports the current website immediately.
- `packages/*` creates shared space for future reusable UI, config, and types.
- the repository is ready for future `supabase/` schema and migration files, but those are intentionally deferred until a data-backed module is introduced.
- data repositories make it possible to start with local seed content and later move to database-backed content with less page-level change.

## File-By-File Plan

### `apps/web/src/content/site.ts`

- Store business-wide configuration:
  - business name
  - phone numbers
  - email
  - Instagram
  - WhatsApp
  - map URL
  - hours
  - owner details
  - location
  - tagline
- Include editable placeholders for:
  - project count
  - owner note
  - team section copy
  - quote-form policy
- Seed with the confirmed current-phase stats:
  - `30+ Years Experience`
  - `500+ Projects Completed`

### `apps/web/src/content/services.ts`

- Define the 8 services with:
  - slug
  - title
  - short summary
  - long summary
  - featured image
  - SEO description
  - source folder mapping

### `apps/web/src/content/projects.ts`

- Define sample project entries grouped from the provided folders.
- Each project should include:
  - title
  - category
  - summary
  - location placeholder
  - materials or finish placeholder
  - cover image
  - image group
  - featured flag

### `apps/web/src/content/testimonials.ts`

- Seed a larger set of clearly marked sample testimonials for later replacement.

### `apps/web/src/content/gallery.ts`

- Map all gallery images to categories and filter groups.
- Keep `Projects` separate from `Gallery`:
  - `Projects` = curated project showcases
  - `Gallery` = broad visual archive

### `apps/web/src/lib/seo/metadata.ts`

- Create reusable metadata builders for:
  - titles
  - descriptions
  - canonical URLs
  - Open Graph
  - robots directives

### `apps/web/src/lib/seo/schema.ts`

- Generate schema markup for:
  - `LocalBusiness`
  - `Organization`
  - `Service`
  - `BreadcrumbList`
  - `ImageObject`

### `apps/web/src/lib/media/filenames.ts`

- Define the SEO filename strategy for all migrated images.
- Example patterns:
  - `alkc-abu-dhabi-custom-wooden-door-01.webp`
  - `alkc-abu-dhabi-majlis-woodwork-02.avif`
  - `alkc-musaffah-carpentry-workshop-exterior.webp`

### `apps/web/src/lib/media/alt-text.ts`

- Define descriptive alt-text mappings for service, project, workshop, and hero imagery.

### `apps/web/src/lib/forms/quote-schema.ts`

- Validate the quote form using `Zod`.
- Planned fields:
  - name
  - phone
  - service interest
  - area or location
  - message
  - optional image uploads
- Upload constraints for this phase:
  - max 5 files
  - image only
  - allowed formats: `jpg`, `jpeg`, `png`, `webp`

### `apps/web/src/app/api/quote/route.ts`

- Handle quote submission server-side.
- Responsibilities:
  - validate input
  - optionally upload images to Supabase Storage
  - send quote notification email to `nazir.alkc@gmail.com`
  - include uploaded file references in the email when present
  - preserve future ability to store lead records in the database without changing the public form contract

### `apps/web/src/lib/data/repositories/*`

- Introduce a repository layer even if launch content is still file-based.
- This enables a later switch from local content to database content with minimal page rewiring.

### `apps/web/src/app/(marketing)/page.tsx`

- Home page composition:
  - hero
  - services preview
  - featured projects preview
  - about teaser
  - stats
  - ample testimonials
  - contact CTA

### `apps/web/src/app/(marketing)/about/page.tsx`

- Story page using the provided About copy.
- Include:
  - business story
  - owner spotlight
  - placeholder team photo section
  - workshop imagery

### `apps/web/src/app/(marketing)/services/page.tsx`

- Services overview plus all 8 services.
- Give Meeting Tables a signature spotlight.

### `apps/web/src/app/(marketing)/projects/page.tsx`

- Dedicated Projects page with grouped image-based project showcases and sample editable data.

### `apps/web/src/app/(marketing)/gallery/page.tsx`

- Filterable gallery archive optimized for mobile browsing.

### `apps/web/src/app/(marketing)/contact/page.tsx`

- Contact details
- WhatsApp CTA
- quote request intro
- quote request form with optional uploads
- map embed
- workshop photo

## Component Breakdown

Primary components planned:

- `SiteHeader`
- `MobileMenu`
- `FloatingWhatsAppButton`
- `HeroSection`
- `ServicesPreview`
- `FeaturedProjects`
- `AboutTeaser`
- `StatsBand`
- `TestimonialsSection`
- `OwnerSpotlight`
- `TeamPlaceholderSection`
- `WorkshopGallery`
- `ServiceListSection`
- `ProjectsShowcaseSection`
- `GalleryFilter`
- `ContactInfoSection`
- `QuoteRequestIntro`
- `QuoteRequestForm`
- `MapEmbed`
- `SectionHeading`
- `GoldDivider`
- `PrimaryButton`
- `SecondaryButton`
- `ServiceCard`
- `ProjectCard`
- `GalleryCard`
- `TestimonialCard`
- `StatCard`
- `SiteFooter`

## SEO Implementation Plan

### On-Page SEO

- unique title and description for every route
- strong heading hierarchy
- semantic HTML landmarks
- keyword-aligned service and location copy
- internal linking between services, projects, gallery, and contact
- local business information repeated consistently

### Technical SEO

- metadata API for canonical URLs and robots directives
- XML sitemap generation
- `robots.txt`
- schema markup
- Open Graph tags
- clean URL slugs
- descriptive image filenames
- optimized alt text
- mobile-first usability

### Off-Page SEO Support

Off-page SEO is not fully controlled in code, but the website should support it by enabling:

- strong share previews
- project pages suitable for backlinks and social sharing
- consistent business details across all indexed pages

## Performance Plan

### Targets

- LCP under `2.5s`
- FID under `100ms` where measured
- CLS under `0.1`

### Implementation Measures

- server components by default
- client components only where necessary
- `WebP` and `AVIF` outputs where appropriate
- descriptive SEO-aligned image filenames
- preload only critical assets
- lazy-load non-critical imagery
- responsive image sizing
- minification and code splitting
- CDN delivery through Vercel
- proper static caching
- lightweight motion only

## Delivery Phasing

### Phase 1: Public Website

- implement only the public website
- use typed local content files behind repository interfaces
- implement quote email flow without database writes
- optionally upload quote images to Supabase Storage

### Phase 2+: Business OS Expansion

- add database tables module-by-module
- introduce Drizzle ORM when the first real persisted module is added
- add Supabase Auth when dashboard access is needed
- add admin routes or a sibling admin app without restructuring the public site

## Content And Design Direction

### Visual System

- Headings: `Playfair Display`
- Body and navigation: `Lato`
- Primary: `#1B3A2D`
- Background: `#F4F0E8`
- Accent: `#BFA06A`
- Text: `#1A1A1A`

### Design Principles

- premium
- elegant
- minimal
- spacious
- mobile-first
- subtle gold dividers
- flat and refined surfaces
- restrained motion

## What Is Still Missing Before Build Starts

These items do not block planning, but they should be confirmed before launch-ready implementation is finalized:

- exact project count for the stats section, or approval to keep it generic
- final testimonial copy, names, and roles if sample content is to be replaced
- final project titles, locations, descriptions, and specs if sample project data is to be replaced
- final owner note for Nazir Ahmed
- real owner portrait
- real team photo
- final domain name
- confirmation that quote requests should go to `nazir.alkc@gmail.com`
- confirmation of upload limits if different from the default assumption:
  - up to 5 images
  - image files only
  - mobile-first flow
- final owner note for Nazir Ahmed if the placeholder text should be replaced before launch

## Verification Steps

When implementation begins, verify the following:

1. All asset folders are mapped correctly into normalized content structures.
2. Production images use descriptive filenames and modern formats where appropriate.
3. All images have meaningful alt text.
4. Home, About, Services, Projects, Gallery, and Contact each have unique metadata.
5. Structured data validates correctly.
6. Sitemap and robots configuration are correct.
7. The quote form works with and without image uploads.
8. Uploaded files store correctly and quote emails contain valid references.
9. Mobile layout remains stable without CLS issues.
10. Lighthouse and runtime measurements align with the target Core Web Vitals.
11. The codebase remains ready for a future admin dashboard without a public-site rewrite.
12. No database tables, Auth setup, or ORM setup are introduced in this phase.

## Execution Order

When approved, implementation should proceed in this order:

1. Initialize the monorepo-ready Next.js project structure.
2. Create the design-token and global-layout foundation.
3. Normalize and rename all source images into SEO-friendly filenames.
4. Build typed content modules for site, services, projects, gallery, and testimonials behind repository interfaces.
5. Implement the six marketing pages.
6. Add SEO infrastructure: metadata, schema, sitemap, and robots.
7. Implement the quote-request form with optional Supabase Storage uploads and Resend email delivery.
8. Optimize rendering, assets, and caching for Core Web Vitals.
9. Run responsive, SEO, and performance QA.
