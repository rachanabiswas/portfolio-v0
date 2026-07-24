# portfolio-v0 - Agent instructions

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
- **Do not use em dashes** (`--`, U+2014) anywhere in the project - use regular hyphens instead

## Packages note

- `@base-ui/react` is installed but **not used** anywhere - avoid unless adding a headless UI primitive
- `sharp` and `unrs-resolver` are trusted dependencies

## Structure

```
src/
├── app/           # App Router pages (/, /about, /projects, /contact)
│   ├── layout.tsx # Root layout: Header, PageTransition wrapper, Footer, ScrollToTop
│   ├── page.tsx   # Home (hero)
│   ├── globals.css# Tailwind v4 + shadcn theme tokens + dark vars
│   ├── robots.ts  # Allow all, sitemap link
│   └── sitemap.ts # All 4 routes
├── components/
│   ├── Layout/       # Header.tsx, Footer.tsx
│   ├── Providers/    # ThemeProvider.tsx
│   ├── shadcnui/     # Installed shadcn components (empty currently)
│   ├── PageTransition.tsx
│   └── ScrollToTop.tsx
├── hooks/
│   └── useInView.ts  # Intersection Observer hook (once by default)
└── lib/
    ├── fonts.ts      # Geist Sans + Geist Mono (next/font/google)
    └── utils.ts      # cn() utility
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
