# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Bilingual (English/Swahili) marketing site for Weledi Tech, a software engineering company targeting Tanzania. All code and content are proprietary to Weledi Tech (see `LICENSE`). Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript. Package manager is pnpm. Every page is statically generated.

## Commands

```bash
pnpm install
pnpm dev                # dev server on http://localhost:3030
pnpm build              # production build
pnpm start              # serve the production build
pnpm exec tsc --noEmit  # type check
```

There is no lint script and no test setup. `next.config.mjs` sets `typescript.ignoreBuildErrors: true`, so `pnpm build` passes even with type errors. Run `tsc --noEmit` to catch them. If it reports errors inside `.next/types/`, those files are stale; run `pnpm build` first to regenerate them.

## Architecture

### Routing: two root layouts

- English is served at the root from `app/(en)/…`. Swahili is served under `/sw` from `app/(sw)/sw/…`.
- Each group has its own root `layout.tsx` so `<html lang>` is correct. As a result, switching language is always a full page load.
- Route files are thin wrappers around page components in `components/home/` and `components/pages/`.
- **To add a page:** create the page component, add one route file in each group, and add the path to `app/sitemap.ts`.
- **404s:**
  - Unmatched URLs render `app/global-not-found.tsx`. This requires `experimental.globalNotFound` in `next.config.mjs`, because with two root layouts there is no single layout to build a 404 from.
  - `notFound()` inside a language renders that group's `not-found.tsx`.
  - Service routes use `dynamicParams = false`, so unknown slugs return 404.

### Content and company facts

- **All copy** lives in `content/en.ts` and `content/sw.ts`, typed by `Dictionary` in `content/types.ts`. TypeScript forces both languages to have the same keys. Components read text with `getDictionary(locale)`; never hard-code copy in components.
- **Swahili review:** the Swahili copy is a draft awaiting native-speaker review.
- **Service catalogue:** `serviceGroups` in `content/types.ts` defines three groups (Build / Connect / Grow) of four services. That order drives the home services section, footer columns, contact-form dropdown, sitemap and the structured-data offer catalogue. Each service has its own page at `/services/<slug>`.
- **Adding a service:** add its slug to a group, add its copy to both dictionaries (TypeScript flags any that are missing), and add an icon in `components/service-icons.ts`.
- **Service pages:** every section is service-specific; none repeats home content. The order is: hero (icon, group pill, CTA); "what we deliver" (`deliver`, 4 cards); "signs you need this" (`fit`, 3 statements in the dark approach-band layout); service FAQ (`faq`, 3 Q&A, also FAQPage JSON-LD); related services in the same group; and a closing CTA titled with the service name (`common.servicePage.cta`). Each service needs `deliver`, `fit` and `faq` in both dictionaries.
- **Company facts** live in `lib/site.ts`: email, phone, WhatsApp, address, social profiles and country served. A `null` or empty value is simply not rendered. The header, footer, contact page and structured data all read from here, so don't hard-code contact details anywhere else.

### Links and page frame

- **Internal links:** always build them with `localePath(locale, path)` from `lib/i18n.ts`. It returns the root path for English and `/sw…` for Swahili.
- **Page frame:** each page renders `SiteShell` (`components/site/`) with its locale-free `path`. `SiteShell` provides the skip link, the sticky `SiteHeader` (client component holding menu and scroll state), `<main>`, `SiteFooter`, and `ScrollReveal`. It also builds the EN/SW switch hrefs from `path`.
- **Shared sections:** `components/sections/` holds the service groups, approach steps, principles cards, engagement models (`engage-section`), FAQ (`faq-section`, native `<details>`, plus FAQPage JSON-LD on the home page) and the contact CTA. The home, About and service pages reuse them.
- **Home page order:** hero (slides auto-advance every 6s and pause on hover or focus; `SLIDE_MS` in `capability-stage.tsx` must match the `slide-progress` animation in CSS), converge rail, services, industries (reusing the work-panel layout), approach, how we engage, principles, FAQ, contact CTA.
- **About page order:** hero; "Weledi" set as a dictionary entry (dark `.name-band`; the converge lines are an SVG inside `.name-point`, so they always leave from the dot); mission and vision; built for Tanzania; an About-specific CTA (`about.cta`, passed to `ContactCta` as `copy`). Don't add home-page sections here: the About page should not repeat home content.
- **Contact page:** form beside a "What happens next" card and a contact-methods card, then a short FAQ that reuses home FAQ entries chosen by index (`contactFaqIndexes` in `contact-page.tsx`, so update it if the FAQ order changes).
- **Privacy policy:** `/privacy` is a draft for legal review, written around Tanzania's Personal Data Protection Act 2022. Its copy is in the dictionaries under `privacy`. It describes the current setup (mailto form, cookieless analytics), so update it if data handling changes, such as adding a mail provider. The `id` passed in must be unique per page, because headings use `${id}-title` for `aria-labelledby`.

### SEO

- `lib/metadata.ts` (`pageMetadata`) sets each page's title, description, canonical URL, `hreflang` alternates (`en`, `sw`, `x-default`) and Open Graph/Twitter previews, using `og-en.jpg` or `og-sw.jpg` per language.
- `lib/structured-data.ts` produces the Organization JSON-LD rendered on every page (via `RootDocument`), plus Service and BreadcrumbList data on service pages.
- `app/sitemap.ts` and `app/robots.ts` are generated by Next.js.

### Contact form

`components/pages/contact-form.tsx` has no backend:

- It composes the message and opens the visitor's email app with a `mailto:` link, or WhatsApp via `wa.me` when `site.whatsapp` is set.
- Arriving with `?service=<slug>` preselects that service; the service pages link this way.
- Replace `handleSubmit` with a server action once a mail provider is chosen.

### Brand motif

The logo is an abstract "converge" mark (three lines merging into a cyan dot), and the brand deliberately avoids a letter "W" mark. The mark lives in `components/weledi-logo.tsx` and `public/icon.svg`, and the copy follows the same idea ("Complexity in. Clarity out."). It also appears as inline SVG in four places:

- the converge rail under the home hero
- the work-panel diagram
- the lines converging on `.contact-point` in the contact CTA
- the contact-details card

New sections and copy should stay on this theme. If the mark changes, update the component and regenerate `icon.svg`, `icon-32x32.png`, `favicon.ico`, `apple-icon.png` (a solid square, because iOS fills transparent corners with black) and `logo-512.png`.

### Styling

Almost all styling is **hand-written CSS in `app/globals.css`, not Tailwind utilities**. Components use semantic class names (`.service-card`, `.approach-step`, `.page-hero`, …). Keep using that pattern.

- **Theme tokens:** the top of the file holds the Tailwind/shadcn imports and `:root` theme tokens, used only by `components/ui/*`. Site colours are variables on `.weledi-shell` (`--ink`, `--paper`, `--blue`, `--cyan`), plus raw hex values in many rules.
- **Line layout:** the original rules are packed onto very long single lines, including whole `@media` blocks, so search by class name rather than scanning by line. Styles for the multi-page site are appended at the end in normal formatting, each followed by its own media queries.
- **Breakpoints (`max-width`):**
  - 900px: tablet
  - 820px: the header switches to the hamburger menu, because the Swahili nav is longer
  - 680px: phone
  - 520px: service cards become one column
  - 390px: small phones
  - There is also a `min-width: 1500px` container rule.
- **Cascade gotcha 1:** a block of `.weledi-shell .xyz { font-size: … }` overrides near the end of the original rules beats the per-section font sizes. Change sizes there.
- **Cascade gotcha 2:** a later base rule beats an earlier media-query rule for the same property. Put responsive overrides after the base rule they modify.
- **Sticky header:**
  - It works only because `.weledi-shell` uses `overflow: clip`; `overflow: hidden` precedes it as a fallback for older browsers. Never put `overflow: hidden/auto/scroll` on an ancestor of the header.
  - `.is-scrolled` fades in the frosted, full-width `.site-header::before`.
  - `html { scroll-padding-top }` must stay equal to the header height (82px, or 72px on phones).
- **Smooth scrolling:** `components/site/smooth-scroll.tsx`, mounted in `RootDocument`, uses Lenis to smooth wheel and trackpad scrolling. Touch scrolling stays native, and Lenis turns itself off for reduced motion. The same component handles `#section` links itself, both same-page clicks and arriving with a hash. It measures the target with `offsetTop`, which ignores the scroll-reveal `transform`, and subtracts `scroll-padding-top`, so sections land exactly under the header. Keep Lenis's own `anchors` option off: it and `scrollIntoView` measure the transformed box, which lands 24px off. Keep that option on: with it off, Lenis holds the scroll position and section links stop moving the page.
- **Hidden scrollbar:** the page scrollbar is hidden on purpose (end of `globals.css`). Scrolling still works with wheel, trackpad, keyboard and touch.
- **Scroll reveal:** `ScrollReveal` adds `motion-ready` to `<html>` and `is-visible` to `.scroll-reveal` sections as they enter view (12% visible). It removes the class again once a section is fully off screen, so sections animate out and back in on every pass. It also re-runs on navigation. Content is hidden only under `.motion-ready`, so it stays visible without JS or with reduced motion.

### Images

- `images.unoptimized: true` is set, and components use plain `<img>`, so optimize assets before adding them. `sharp` is installed as a Next.js dependency; resolve it with `require.resolve('sharp', { paths: [require.resolve('next')] })`.
- The hero is `public/weledi-systems.webp`. `weledi-systems.png` is the uncompressed master and is not served by any page.
- `og-en.jpg` and `og-sw.jpg` (1200×630, under 100 KB for WhatsApp previews) are static renders of the hero headline. Re-export them if the headline changes.

### Other notes

- shadcn uses the `base-nova` style, so primitives come from `@base-ui/react`, not Radix. Add components with `pnpm dlx shadcn@latest add <name>`. `components/ui/button.tsx` is currently unused. The path alias `@/*` maps to the repo root.
- `@vercel/analytics` is rendered only when `VERCEL=1` at build time, i.e. when hosted on Vercel. Elsewhere its script would 404.
- **Fonts:** Geist and Geist Mono, self-hosted via `next/font` in `lib/fonts.ts` and exposed as `--font-sans` and `--font-mono` on `<html>`. CSS uses `var(--font-sans)` and `var(--font-mono)` with Arial and monospace as fallbacks. `global-not-found.tsx` applies the font variables itself, because it bypasses the layouts.
- **Accessibility:** Lighthouse scores 100 for accessibility, best practices and SEO. Keep small grey text at #5f6977 or #687180 or darker (4.5:1 on the paper background). Visible link text must be part of the accessible name: use `.sr-only` spans for extra context rather than `aria-label`.
- The viewport is locked to a light colour scheme; no dark tokens are defined.
