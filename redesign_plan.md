# Portfolio re-architecture and redesign plan

## 1. Goal

Keep the current portfolio live while we build three complete preview portfolios. Each preview is a full variant with Home, About, Projects, and Contact pages. We compare the full experiences, choose one, and promote it to the main routes. The other two are removed after confirmation.

## 2. Working assumption

Each preview is a complete four-page portfolio: Home, About, Projects, and Contact. We compare three full experiences, not three isolated page mockups. Each preview gets its own layout, navigation, footer, typography, palette, and motion.

## 3. Documentation split

- `AGENTS.md` holds the durable owner context, preview workflow, repository structure, and conventions.
- `redesign_plan.md` holds the design directions, architecture, build phases, review process, and risks.

The owner is Rachana Biswas, a female software engineer based in Kolkata, India. Read `AGENTS.md` first for the full owner context, voice rules, and preview workflow.

## 4. Architecture

The current root layout owns too much: Header, main wrapper, Footer, ThemeProvider, and ScrollToTop. Previews need their own chrome, so the root layout becomes a minimal shell and the current site moves into a route group.

```text
src/app/
├── layout.tsx                  # minimal root: html, body, metadata, JSON-LD
├── (site)/
│   ├── layout.tsx              # current site chrome and theme provider
│   ├── page.tsx
│   ├── about/page.tsx
│   ├── projects/page.tsx
│   └── contact/page.tsx
├── (previews)/
│   ├── layout.tsx              # shared PreviewBar and neutral shell
│   ├── preview-one/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── about/page.tsx
│   │   ├── projects/page.tsx
│   │   └── contact/page.tsx
│   ├── preview-two/
│   └── preview-three/
```

Supporting files:

- `src/components/previews/` for each variant's components.
- `src/components/previews/shared/PreviewBar.tsx` for switching between previews and the live site.
- `src/lib/content.ts` for shared facts: bio, skills, focus areas, social links, and location.
- `src/lib/github.ts` for the shared GitHub stars fetch currently inside the projects page.
- `src/lib/fonts.ts` extended with each preview's font variables.
- `src/app/globals.css` with prefixed token sets such as `p1-paper`, `p2-blueprint`, and `p3-night`, mapped through `@theme inline`.

Isolation rules:

- Preview layouts do not use the site's shadcn semantic tokens.
- Each preview scopes its colors and fonts under its own wrapper class.
- Each preview has a fixed theme that belongs to its concept.
- The root body stays neutral. The site shell and each preview shell set their own background and text colors.
- Preview pages export `robots: { index: false, follow: false }`.

## 5. The three design directions

### Preview One: Margin Notes

A portfolio as a working notebook. A left identity rail holds the person, the city, the live IST time, and current notes. The right side holds the work. It reads like a thoughtful letter from an engineer, not a résumé template.

**Palette:** Paper `#F2F4EF`, Ink `#16211C`, Moss `#2E5B45`, Marigold `#E2A72E`, Soft ink `#5C6B62`, Rule `#C9D2C7`.

**Type:** Newsreader for display, Archivo for body and UI.

**Layout sketch:**

```text
+----------------------------------------------+
| RACHANA BISWAS          home  about  work     |
|                                              |
| Kolkata 22:41   I build software that        |
| currently       behaves well.                |
| learning        A fullstack engineer in      |
|                 Kolkata.                     |
|                                              |
| selected work                                |
| listly          task management   Next/Prisma|
| file-crud       relations         Next/SQLite|
+----------------------------------------------+
```

**Principles:** Writing over decoration. Margins are structure. Marigold is used only for interaction and status. No cards, no gradients, no centered hero. One ink-reveal on load, and links draw an underline on hover. The memorable element is the live Kolkata time and marginal notes.

### Preview Two: Blueprint

A portfolio as an engineering drawing. The page is a measured sheet with a coordinate rail, title block, grid, and revision notes. It feels precise, technical, and calm.

**Palette:** Blueprint `#0A2A4A`, Cyan paper `#E9F1F7`, White `#FBFDFE`, Signal `#F2C14E`, Redline `#C8463A`, Grid `#B9CDDC`.

**Type:** Chivo for display and body, IBM Plex Mono for labels and the schematic.

**Layout sketch:**

```text
+----------------------------------------------+
| RACHANA BISWAS / SOFTWARE ENGINEER   KOLKATA |
|----------------------------------------------|
| A | TITLE BLOCK                               |
|   | NAME / ROLE / LOCATION / STATUS           |
|   | [ schematic stack diagram ]               |
|----------------------------------------------|
| B | SELECTED WORK                             |
|   | PROJECT   TYPE   STACK   LINK             |
|----------------------------------------------|
| C | CONTACT / REVISION BLOCK                  |
+----------------------------------------------+
```

**Principles:** Precision as personality. The grid and title block are real structural devices, not decoration. Projects are spec-sheet rows, not numbered cards. One SVG line-draw sequence on load, then static. The memorable element is the schematic stack diagram.

### Preview Three: After Hours

A portfolio as a cinema poster for a person. Kolkata after dark is the stage, and the work is now showing. It is warm, bold, and cinematic without becoming a neon terminal.

**Palette:** Night `#101A16`, Marquee `#F6C453`, Curtain `#D95D6A`, Paper `#F5EFE2`, Muted `#9AA79F`, Line `#2C3A33`.

**Type:** Anton for display, Instrument Sans for body.

**Layout sketch:**

```text
+----------------------------------------------+
| RACHANA BISWAS              KOLKATA / IST     |
|----------------------------------------------|
|                                              |
|   RACHANA                                    |
|   BISWAS                                     |
|   fullstack software engineer                |
|                                              |
|   [see the work]          [say hello]        |
|----------------------------------------------|
| NOW SHOWING                                  |
| listly        task management   Next/Prisma  |
| file-crud     relations         Next/SQLite  |
|----------------------------------------------|
| box office: email / github / linkedin        |
+----------------------------------------------+
```

**Principles:** One big typographic gesture. Sharp edges. Accent used like marquee light. Projects are poster bills, and contact is a ticket stub. One curtain or light reveal on load. The memorable element is the poster hero and ticket-stub contact.

## 6. Review against the brief

None of the three relies on the common generated-design defaults: warm cream with terracotta, near-black with acid green, broadsheet hairline columns, or identical rounded cards.

- Preview One uses cool paper, deep green, and marigold, with a working notebook structure.
- Preview Two uses a light blueprint palette and a real title block, not a terminal window.
- Preview Three uses a warm green-black cinema palette and poster structure, not neon-on-black or gradient text.
- Each variant has one memorable element and one orchestrated load moment. The rest stays quiet.

## 7. Content plan

All three previews share the same facts: name, role, location, email, GitHub, LinkedIn, the three projects, the current skills and levels, the three focus areas, and the existing bio facts. Each preview changes the voice and structure, not the facts. We do not invent employers, years of experience, or personal details. We do not use stock photos or fake portraits. If you have a photo, we can add it to the chosen design later.

## 8. Build phases

**Phase 0: Foundation.** Update `AGENTS.md`. Move the current site into `(site)` with its own layout. Make the root layout minimal. Add shared content and GitHub helpers. Add preview route shells, scoped tokens, fonts, and the PreviewBar. Verify the current site still works at all four routes. Run lint and build.

**Phase 1: Preview One.** Build all four pages, responsive navigation, footer, live IST clock, and marginal notes. QA at mobile, tablet, and desktop.

**Phase 2: Preview Two.** Build all four pages, the title block, coordinate rail, and schematic stack diagram. QA at mobile, tablet, and desktop.

**Phase 3: Preview Three.** Build all four pages, the poster hero, project bills, and ticket stub. QA at mobile, tablet, and desktop.

**Phase 4: Review.** Capture desktop and mobile screenshots if the environment allows. Review each preview against its brief and the quality checklist. Compare with a simple scorecard: first impression, distinctiveness, clarity, craft, mobile, maintainability, and fit.

**Phase 5: Selection and promotion.** You choose the winner. Promote it to the main routes. Update metadata, sitemap, and `AGENTS.md`. Remove the other previews after your confirmation. Commit the previews before promotion so they remain recoverable in git history.

## 9. Quality checklist

- Responsive at 360, 768, 1280, and 1440 pixels.
- No horizontal scrolling.
- Visible keyboard focus on every interactive element.
- Semantic landmarks and a skip link.
- Mobile navigation works with keyboard and touch.
- Color contrast meets WCAG AA for body text.
- `prefers-reduced-motion` is respected.
- No em dashes.
- No placeholder lorem ipsum.
- No fake credentials or personal details.
- Preview routes are `noindex` and absent from the sitemap.
- `bun run lint` and `bun run build` pass.

## 10. Risks and how we handle them

- **Scope:** 12 pages is a lot. We reuse shared content and small variant primitives, and we do not add features like project filtering unless the design needs them.
- **Design convergence:** The three variants use different layout skeletons, not just different colors.
- **CSS bleed:** Prefixed tokens and scoped wrappers keep each variant isolated.
- **Font performance:** Two families per variant, loaded only in that preview layout.
- **Current site regression:** The route group move is verified before any preview work starts.
- **Preview indexing:** `noindex` metadata and no sitemap entries.

## 11. Next step

If this plan looks right, start with Phase 0. If you want to change one of the three directions, name the variant and the feeling you want instead, then revise the plan before building.
