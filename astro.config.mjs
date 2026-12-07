// @ts-check
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';
import svelte from '@astrojs/svelte';
import { d1, r2 } from '@emdash-cms/cloudflare';
import { defineConfig, fontProviders } from 'astro/config';
import emdash from 'emdash/astro';
import { Features } from 'lightningcss';

// https://astro.build/config
export default defineConfig({
  site: 'https://luxus.ai',
  output: 'server',
  adapter: cloudflare(),
  image: {
    layout: 'constrained',
    responsiveStyles: true,
  },
  vite: {
    css: {
      // Keep light-dark() native so the manual theme switcher overrides
      // prefers-color-scheme via color-scheme on :root.
      lightningcss: { exclude: Features.LightDark },
    },
  },
  integrations: [
    react(),
    svelte(),
    emdash({
      database: d1({ binding: 'DB', session: 'auto', coalesce: true }),
      storage: r2({ binding: 'MEDIA' }),
    }),
  ],
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Instrument Serif',
      cssVariable: '--font-display',
      weights: [400],
      styles: ['normal', 'italic'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Inter',
      cssVariable: '--font-sans',
      weights: [400, 500, 600],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'JetBrains Mono',
      cssVariable: '--font-mono',
      weights: [400, 500],
      fallbacks: ['ui-monospace', 'monospace'],
    },
  ],
  devToolbar: { enabled: false },
});
