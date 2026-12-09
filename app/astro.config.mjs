// @ts-check
import { defineConfig } from 'astro/config';

// Pages: /disney/ (default). OpenBot root: ASTRO_BASE=/ npm run build
const base = process.env.ASTRO_BASE || '/disney/';

// https://astro.build/config
export default defineConfig({
  site: 'https://blackexchange.github.io',
  base,
});
