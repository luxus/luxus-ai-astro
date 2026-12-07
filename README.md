# luxus.ai

Personal website, interactive CV dossier, and EmDash-powered blog for **Kai Löhnert** (`@luxus`).

## Stack

- **Astro 7** (`output: "server"`) on **Cloudflare Workers** (`@astrojs/cloudflare`)
- **EmDash CMS** (`emdash` + `@emdash-cms/cloudflare`) using **D1** (`DB`), **R2** (`MEDIA`), and **Durable Objects** (`EmDashRoom`)
- **Svelte 5** + **`@ui-sdk/svelte`** & **`@ui-sdk/core`** for interactive UI islands (`ThemeSwitcher`, `CommandPalette`, `CvExplorer`)

## Local Development

```bash
npm install
npm run dev
```

Visit:
- `http://localhost:4321/` — Overview
- `http://localhost:4321/cv` — Interactive CV dossier (with print/PDF support)
- `http://localhost:4321/blog` — Blog index (powered by EmDash `posts`)
- `http://localhost:4321/_emdash/admin` — EmDash CMS admin panel

## Typechecking & Building

```bash
npm run generate-types
npm run typecheck
npm run build
```

## Cloudflare Deployment

1. Create D1 database and R2 bucket if not already provisioned:
   ```bash
   npx wrangler d1 create luxus-emdash
   npx wrangler r2 bucket create luxus-emdash-media
   ```
   Add the returned `database_id` to `wrangler.jsonc`.
2. Push your local encryption key from `.env` as a Cloudflare Worker secret:
   ```bash
   npx wrangler secret put EMDASH_ENCRYPTION_KEY
   ```
3. Build and deploy:
   ```bash
   npm run deploy
   ```
