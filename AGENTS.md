# portfolio-v0 - Agent instructions

## Owner context

- **Owner:** Rachana Biswas, a female software engineer based in Kolkata, India.
- **Role framing:** Fullstack software engineer, learning in public.
- **Pronouns:** Use she/her in site copy.
- **Location:** Kolkata, India. Use IST for any local time display.
- **Voice:** Confident, warm, plain-spoken. Write in first person on the site.
- **Design stance:** Avoid gendered defaults such as pink or rose palettes and floral motifs unless a concept specifically earns them. Let the work, the city, and the engineering practice shape the identity.
- **Accuracy:** Do not invent employers, years of experience, credentials, or personal details. The city is a reference, not a costume.

## Stack

- **Next.js 16** (App Router, `typedRoutes: true` - type-safe Link hrefs)
- **React 19** with **React Compiler** enabled (`reactCompiler: true`)
- **Tailwind CSS v4** - CSS-first config (no `tailwind.config.js`; all theme tokens in `src/app/globals.css`)
- **shadcn/ui** `base-nova` style - components go in `@/components/shadcnui`
- **TypeScript** (strict), **ESLint** (Next.js core-web-vitals + TS), **Prettier** (with `prettier-plugin-tailwindcss`)
- **Engine:** Node >= 24, npm >= 11

## Commands

```sh
bun run dev       # dev server
bun run build     # production build (runs TS check)
bun run lint      # ESLint only
bun run prod      # lint → build → start (full pipeline)
bunx shadcn add <item>  # add shadcn component (or npx)
```

No test framework is configured.

## Preview workflow

- Three complete portfolio variants live at `/preview-one`, `/preview-two`, and `/preview-three`.
- Each preview has Home, About, Projects, and Contact pages plus its own layout, navigation, and footer.
- Preview routes export `robots: { index: false, follow: false }` and are excluded from the sitemap.
- Preview variants use prefixed design tokens (`--p1-*`, `--p2-*`, `--p3-*`) scoped to their wrapper. Do not use the site's shadcn semantic tokens inside previews.
- Each preview has a fixed theme that belongs to its concept. The chosen design can add a theme toggle later if requested.
- After the winning variant is chosen, promote it to the main routes and remove the other previews after confirmation.
- The detailed redesign plan lives in `redesign_plan.md`.

## Code conventions

- **`cn()`** from `@/lib/utils` - always use for conditional classes (`clsx` + `tailwind-merge`)
- **`@/*`** path alias maps to `./src/*`
- **All styling is inline Tailwind utilities** - no CSS modules or styled-components
- **Prettier** enforces: `bracketSameLine: true`, `experimentalTernaries: true`, `singleAttributePerLine: true`
- Animation via **`tw-animate-css`** classes: `animate-in fade-in slide-in-from-bottom-6 duration-700`
- **Custom hook** for scroll-triggered animations: `useInView` from `@/hooks/useInView`
- **`"use client"`** directive on any component using hooks or browser APIs
- **Metadata** exported from page files for SEO (`layout.tsx` root, each page overrides)
- **Icons** via `lucide-react`
- **Dark mode** via `next-themes` with `attribute="class"`, `defaultTheme="dark"`, `enableSystem={false}`
- **CSS import order** in `globals.css`: `tailwindcss` → `tw-animate-css` → `shadcn/tailwind.css`
- **Shared content** lives in `src/lib/content.ts` - do not duplicate or invent facts across previews
- **No stock photos or fake portraits** - use typography, color, and layout instead
- **Do not use em dashes** (`--`, U+2014) anywhere in the project - use regular hyphens instead

## Packages note

- `@base-ui/react` is installed but **not used** anywhere - avoid unless adding a headless UI primitive
- `sharp` and `unrs-resolver` are trusted dependencies

## Structure

```
src/
├── app/
│   ├── layout.tsx      # Minimal root shell: html, body, metadata, JSON-LD
│   ├── (site)/         # Current site: /, /about, /projects, /contact
│   │   └── layout.tsx  # ThemeProvider, Header, main, Footer, ScrollToTop
│   ├── (previews)/     # Shared preview shell and PreviewBar
│   │   ├── preview-one/
│   │   ├── preview-two/
│   │   └── preview-three/
│   ├── globals.css     # Tailwind v4, site tokens, preview token sets
│   ├── robots.ts       # Allow all, sitemap link
│   └── sitemap.ts      # Main routes only; previews excluded
├── components/
│   ├── Layout/         # Header.tsx, Footer.tsx
│   ├── Providers/      # ThemeProvider.tsx
│   ├── previews/       # Variant components and shared PreviewBar
│   ├── shadcnui/       # Installed shadcn components
│   ├── PageTransition.tsx
│   └── ScrollToTop.tsx
├── hooks/
│   └── useInView.ts    # Intersection Observer hook (once by default)
└── lib/
    ├── content.ts      # Shared facts for all variants
    ├── fonts.ts        # Site and preview font loaders
    ├── github.ts       # Shared GitHub stats fetch
    ├── projects.ts     # Project data
    ├── site.ts         # Site metadata and links
    └── utils.ts        # cn() utility
```

## Git

```powershell
# Use PowerShell here-strings for commit messages
git add -A
git commit -m @"
type(scope): description

body
"@
```

Match existing commit style: `feat:`, `fix:`, value-semantic prefixes, no emoji.
