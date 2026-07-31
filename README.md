# portfolio-v0

Personal portfolio built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4.

## Stack

- **Next.js 16** (App Router, `typedRoutes: true`)
- **React 19** with the React Compiler enabled
- **Tailwind CSS v4** (CSS-first config, all theme tokens in `src/app/globals.css`)
- **shadcn/ui** `base-nova` components in `src/components/shadcnui`
- **next-themes** dark mode, default dark
- **Geist Sans + Geist Mono** via `next/font/google`

## Commands

```sh
bun run dev       # dev server
bun run build     # production build (runs TS check)
bun run lint      # ESLint only
bun run prod      # lint, build, start (full pipeline)
bunx shadcn add <item>  # add a shadcn component
```

Requires Node >= 24 and npm >= 11.

## Pages

| Route       | Content                                     |
| ----------- | ------------------------------------------- |
| `/`         | Hero with brand gradient, CTAs, scroll cue  |
| `/about`    | Bio, categorized skill badges, focus areas  |
| `/projects` | Tag filtering, GitHub star counts, featured |
| `/contact`  | Social links                                |

## Features

- Rose/pink brand theme with a soft background glow (light + dark)
- Scroll-triggered reveal animations via `useInView` (`src/hooks/useInView.ts`)
- Page transition fades and a floating scroll-to-top button
- Per-page metadata, dynamic OG images, JSON-LD structured data, sitemap, robots
- Custom `404`, error boundary, and loading states
- Project data lives in `src/lib/projects.ts`; star counts are fetched from the GitHub API at build time with a graceful fallback

## Structure

```
src/
├── app/            # Routes, globals.css, OG images, not-found/error/loading
├── components/     # Page content components, Layout, Providers, shadcnui
├── hooks/          # useInView (IntersectionObserver)
└── lib/            # site.ts, fonts.ts, projects.ts, og.tsx, utils.ts
```

## License

MIT
