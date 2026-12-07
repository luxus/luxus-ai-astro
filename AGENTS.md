# AGENTS.md

This file provides guidance for AI agents working in the **luxus.ai** repository.

## Stack Overview

- **Framework**: Astro 7 (`output: "server"`), deployed to Cloudflare Workers via `@astrojs/cloudflare`
- **CMS**: EmDash (`emdash` + `@emdash-cms/cloudflare`) backed by Cloudflare D1 (`DB`), R2 (`MEDIA`), and Durable Objects (`EmDashRoom`)
- **Interactive UI**: Svelte 5 (`>= 5.33`) via `@astrojs/svelte`, using `@ui-sdk/svelte` and `@ui-sdk/core`
- **Admin UI**: React 19 via `@astrojs/react` (required by EmDash `/_emdash/admin`)
- **Language**: TypeScript with strict mode (`strictNullChecks: true`)

## ui-sdk Requirement

Before using ui-sdk, follow the ui-sdk skill if it's installed, and read `node_modules/@ui-sdk/svelte/docs/llms.txt`. To build a new component, also search `node_modules/@ui-sdk/svelte/docs/core.md` by heading, and read `rendering.md` next to it.

## Commands

| Command | Description |
|---------|-------------|
| `npm install` | Install dependencies |
| `npm run dev` | Start local Astro + EmDash + Wrangler dev server (`localhost:4321`) |
| `npm run build` | Build production Cloudflare Worker bundle to `./dist/` |
| `npm run preview` | Preview production build locally |
| `npm run deploy` | Build and deploy to Cloudflare Workers |
| `npm run typecheck` | Run `astro check` TypeScript diagnostics |
| `npm run generate-types` | Sync Cloudflare Worker binding types (`worker-configuration.d.ts`) |

## Project Structure

```text
seed/
  seed.json            # EmDash schema, collections (posts, cv_entries), taxonomies, menus
src/
  components/          # Astro and Svelte 5 (@ui-sdk/svelte) components
  data/                # Site constants and CV fallback/domain helpers
  layouts/             # BaseLayout.astro
  pages/               # File-based SSR routes (/, /cv, /blog, /blog/[slug], /rss.xml, /404)
  styles/              # tokens.css, global.css, prose.css
  utils/               # Formatting and PortableText utilities
  live.config.ts       # EmDash live content collection loader
  worker.ts            # Cloudflare Worker entrypoint exporting EmDashWorker & Durable Objects
astro.config.mjs       # Astro 7, Cloudflare adapter, React, Svelte, EmDash, and Google Fonts
wrangler.jsonc         # Cloudflare Worker bindings (D1, R2, Durable Objects, cron)
emdash-env.d.ts        # EmDash collection type declarations
```

## Coding Conventions

- **Astro components**: Explicit `interface Props` in frontmatter, semantic HTML5, scoped `<style>` blocks.
- **Svelte 5 components**: Use runes (`$state`, `$derived`, `$effect`, `$props`). Build interactive primitives with `@ui-sdk/svelte` (`SegmentedControl`, `Accordion`, `Dialog`, `Command`, `Button`, `shortcuts`). Keep server and initial client renders deterministic per `server-rendering.md`.
- **Styling**: Use CSS custom properties from `src/styles/tokens.css` with native `light-dark()` so Light, Dark, and System themes work seamlessly. Keep `lightningcss: { exclude: Features.LightDark }` in `astro.config.mjs`.
- **EmDash**: Query collections via `getEmDashCollection` / `getEmDashEntry` / `getTermsForEntries` from `"emdash"`. Keep `emdash-env.d.ts` aligned with `seed/seed.json`.
- **Cloudflare Workers**: Run `npm run generate-types` after modifying bindings in `wrangler.jsonc`. Never commit `.env` or secrets.
