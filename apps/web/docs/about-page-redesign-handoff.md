# About Page Redesign Handoff

## Audit Summary

- Brand voice is strongest when it sounds measured, workshop-led, and quietly confident rather than promotional.
- Existing strengths were authentic workshop imagery, a disciplined serif/sans pairing, and the strong line "Built to outlast us."
- Existing gaps were page-specific hardcoded structure, limited hierarchy between narrative moments, and no analytics or engagement tracking in the project.
- There is currently no analytics stack, no Web Vitals collection, and no user-testing instrumentation in the repository.

## Design Direction

- Replace brochure-like stacked sections with a slower editorial rhythm.
- Use more negative space and fewer simultaneous focal points per section.
- Keep Playfair Display for narrative moments and Lato for body, labels, and actions.
- Use the existing palette with more restraint: deep green for anchor sections, cream for breathing room, and gold only as a precision accent.
- Favor real workshop and project imagery already present in the codebase over generic decorative media.

## Implemented On Page

- Full-screen image-led hero with subtle parallax and logo watermark.
- Asymmetric introduction with a clear narrative lead and a denser supporting copy rail.
- Three staggered craft-principle cards that explain how ALKC works.
- Founder perspective section with a sticky media panel and supporting facts.
- Editorial image composition with contextual hover treatment rather than a plain gallery grid.
- Minimal closing CTA with direct paths to WhatsApp and Projects.

## Accessibility Notes

- Palette remains aligned to the established brand colors and keeps dark text on light backgrounds, plus light text on deep green backgrounds.
- Motion is intentionally light and respects `prefers-reduced-motion`.
- Content hierarchy is structured with semantic headings and readable body line lengths.

## Performance Notes

- Continue using `next/image` for all media-heavy sections.
- Keep hero image priority only on the opening frame.
- Avoid adding heavy animation libraries; the current reveal system uses native Intersection Observer plus CSS transitions.
- Validate final page with Lighthouse once deployed and target:
  - LCP under 2.5s
  - CLS below 0.1
  - INP below 200ms

## Recommended Tracking Plan

- Add pageview tracking for `/about`.
- Track CTA clicks for WhatsApp and `View Our Work`.
- Track scroll milestones at approximately 25%, 50%, 75%, and CTA visibility.
- Track outbound transitions from About to Contact, Projects, and WhatsApp.
- Add Web Vitals reporting for route-level performance after deployment.

## Validation Plan

- Run a quick five-person qualitative review using two questions:
  - "What do you remember most about this brand after viewing the page?"
  - "Would this page make you trust them with a premium carpentry project?"
- Compare against the previous page using:
  - time on page
  - CTA click-through rate
  - scroll depth completion
  - WhatsApp initiation rate

## Deliverables Note

- This repository now contains the implemented page and this development handoff.
- A real Figma prototype and formal user testing report still require external tooling and participants; they are not generated from this codebase environment.
