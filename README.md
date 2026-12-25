# Monolith

### Enterprise infrastructure you can explore end to end, from the first rack to a simulated outage.

Monolith is a bilingual (English and Thai) demo site for a data center and systems integration firm in Bangkok. It is built to feel like a real engineering showcase: seven service lines with detailed pages, an interactive isometric system map, a 3D data center room you can rotate and break, a Solution Finder that drafts your architecture path, six industry case studies with downloadable handover briefs, and a seven-layer OSI troubleshooting walkthrough. Everything runs in the browser; no inquiry is ever sent to a server, and the quote form opens an email draft or downloads a plain-text brief.

![Hero](docs/hero.jpg)

| 3D data center | Solution Finder | OSI model |
| --- | --- | --- |
| ![Interactive 3D data center room with equipment and outage controls](docs/room.jpg) | ![Solution Finder showing project priorities and plan preview](docs/finder.jpg) | ![Seven-layer OSI troubleshooting walkthrough](docs/osi.jpg) |

## Features

**Explore and plan**

- Switch between three looping hero views (Enterprise Storage, Network Integration and Managed IT), each paired with a silent video clip and sharpened WebP poster.
- Inspect the interactive isometric system map on the home page to jump directly into each service or open the 3D data center room.
- Use the **Solution Finder** at `/finder` to pick a project priority, set the number of sites, preview the connection path, and carry your selections straight into the quote request form.
- Read each of the seven **service pages** for the problems it solves, a four-step delivery plan, who it suits and service-specific FAQs, with deliverables, timeline and technology alongside.
- Compare three engagement scopes (site survey & design, procurement & installation, maintenance & support) with expanding cards and pre-filled contact links.

**Simulate and troubleshoot**

- Open the **Interactive data center** at `/data-center-tour` to orbit around an orthographic 3D room, open the server rack door, click eight types of equipment, and trigger Power loss, WAN outage, or Server failure simulations with live status steps and readings below the stage.
- Trace a realistic branch-to-application issue through all seven layers of the **OSI model** at `/knowledge/osi`, stepping up and down between Physical and Application with checks and expected evidence for each layer.
- Drag or step through the horizontal technology ecosystem marquee with pointer capture and keyboard arrow keys; it automatically pauses on hover, focus, drag, off-screen visibility, or reduced-motion preference.

**Bilingual delivery and briefs**

- Toggle cleanly between English (`/`) and Thai (`/th`) on every page without losing your scroll position.
- Browse six simulated **Case studies** by industry (Banking, Manufacturing, Healthcare, Telecom, Retail & Logistics, Public Sector & Energy), inspect acceptance tests and references, and download a sample scope `.txt` checklist.
- Browse six industry cards at `/industries` with the four questions asked in every sector. Compare sectors at `/knowledge/priorities` in a table that becomes stacked cards on phones (priority, common standards, where we start), followed by ranked priorities and how each is tested.
- Use the **Knowledge center** at `/knowledge`, an index of eight entries: the OSI walkthrough, the interactive data center, the Solution Finder, the technology ecosystem, downloadable planning checklists, a glossary of project terms, common questions and priorities by sector (a comparison table plus ranked priorities and how each is tested). The About page adds how the team works and who is on a project.
- Read the short **Privacy policy** at `/privacy`. It describes what the site does and does not do with data (the form sends nothing, and the site sets no cookies and runs no analytics). It is a template for a fictional company and should be reviewed by a qualified adviser before any real use.
- Prepare a **Quote request** at `/contact`: pre-populated from the Finder, an industry case study, or an engagement option, with a review step before generating a `mailto:` draft or downloadable brief.

![Case studies](docs/cases.jpg)

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack, Cache Components) and React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 and hand-written CSS (`globals.css`, `studio.css`, `presentation.css`) |
| 3D engine | Three.js (`WebGL2` with automatic `SVGRenderer` fallback) |
| Animation | Framer Motion and CSS keyframes |
| Icons | Lucide React |
| Typography | Manrope Variable, Inter, JetBrains Mono, IBM Plex Sans Thai |

Hero videos come from Pexels. Site imagery includes Pexels photographs and AI-generated illustrations. Monolith Systems, all project counts, and all case studies are fictional examples.

## Getting started

This project requires Node.js 22.12 or later and pnpm. To install the pinned pnpm version, run `npm install --global pnpm@10.28.0`.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Build for production (pre-renders 53 static routes) |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Lint with ESLint |

### Configuration

`NEXT_PUBLIC_SITE_URL` is the optional public origin (for example `https://example.com`) used as `metadataBase` so canonical, alternate-language and OpenGraph image URLs are absolute. Leave it unset until you have a real domain. Without it, the OpenGraph image URL falls back to the Vercel deployment URL when hosted on Vercel, and the canonical link is completed in the browser from the current origin.

`NEXT_PUBLIC_ALLOW_INDEXING` controls search engine visibility. Because this is a demo, every page is served with `noindex, nofollow` and `robots.txt` disallows everything by default. `robots.txt` still lets link-preview bots (Twitter, Slack, LinkedIn, Facebook, WhatsApp, Discord, Telegram) fetch pages and the `/opengraph-image` card so shared links unfurl. Set the variable to `true` on a real production domain to allow indexing and drop the `Disallow` rule.

## Notes

All 23 pages in English and Thai are statically generated through `src/app/[...path]/page.tsx` using `generateStaticParams()`. Route lookups guard against prototype keys with `Object.hasOwn(routes, path)` before rendering or returning `notFound()`.

The 3D room (`src/components/room-engine.ts`) is code-split and lazily imported only when it approaches the viewport via `IntersectionObserver`. It uses an orthographic camera with damped zoom and rack-door hinges, renders on demand with a dirty-flag loop (pausing off-screen or in hidden tabs), and falls back seamlessly to Three.js `SVGRenderer` when WebGL2 is unavailable.

The home page hero map (`src/components/SystemStack.tsx` and `src/components/Stations.tsx`) is a single inline SVG with percentage-positioned `<Link>` hit targets and CSS packet animations. Both wide desktop and compact mobile layouts reuse the exact same geometry without loading duplicate assets.

The language toggle in `src/components/Navbar.tsx` records the element closest to the viewport's upper third before calling `history.replaceState` to switch between `/` and `/th`, then compensates for wrapped Thai line heights inside `useLayoutEffect` so the page never jumps under the reader.

Raster imagery in `public/images/` and `public/videos/*.webp` is sharpened and encoded to WebP, and served as-is through `next/image` with `unoptimized: true`, so new images need to be resized and compressed before they are added. The brand wordmark pairs the standalone vector icon (`public/monolith-mark.svg`) with crisp HTML typography (`MONOLITH`) so it stays sharp at every size.

The quote form (`src/components/ContactFooter.tsx`) never transmits user data to a backend; query parameters are validated strictly (`?need=`, `?sites=`, `?service=`, `?industry=`, `?scope=`), and submissions produce a client-side review panel with a `mailto:` link and a `data:text/plain` brief download. Security headers are configured in `next.config.ts`: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy` and `Strict-Transport-Security` everywhere, plus a same-origin `Content-Security-Policy` in production builds only (the dev server needs `eval` for hot reload). `X-Powered-By` is switched off. The CSP keeps `'unsafe-inline'` for scripts because Next.js emits inline bootstrap code; moving to nonces would tighten it.

Unknown URLs render the not-found page marked `noindex`. Because the catch-all route streams, some of them are served with status 200 rather than 404.

## Where things are

- `src/app/`: App Router pages, catch-all static route generator (`[...path]/page.tsx`), the generated OpenGraph image and app icon, `robots.ts`, and stylesheets (`globals.css`, `studio.css`, `presentation.css`)
- `src/components/`: page sections, `Site.tsx` route switch, `Navbar.tsx` and HTML wordmark, `SystemStack.tsx` + `Stations.tsx`, `Room.tsx` + `room-engine.ts`, `Finder.tsx`, `Deployments.tsx`, `Industries.tsx`, `Insights.tsx` (sector comparison, checklists, glossary, FAQ and the service-page sections), `Architecture.tsx`, `Ecosystem.tsx`, `ContactFooter.tsx`, `Privacy.tsx` and `Language.tsx`
- `src/config/brand.ts`: brand name, tagline, email, optional site URL and the search-indexing switch
- `src/data/catalog.ts`: service definitions, route map, and URL helpers
- `src/data/serviceDetails.ts`: the longer English and Thai copy for each service page (problems, steps, fit and FAQs)
- `src/data/scenarios.ts`: simulated industry case studies, handover documents, and shared counter figures
- `src/data/site-content.ts`: hero slides, English service summaries and deliverables, methodology stages, deployments, and OSI layers
- `public/`: sharpened WebP photography, hero video loops and posters, and brand SVGs (`monolith.svg`, `monolith-mark.svg`, `monolith-logo.svg`)

Content updates rarely require editing components. To add or update a service, edit `categories` in `src/data/catalog.ts`, its matching entry in `src/data/site-content.ts` and its section in `src/data/serviceDetails.ts`. To adjust simulated project counters or case-study briefs, update `projectSizes` and `cases` in `src/data/scenarios.ts`.

## License

© 2026 Monolith by windyoncloud. All rights reserved.
