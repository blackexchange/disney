// @ts-check
import { defineConfig } from 'astro/config';

// OpenBot (site oficial): base `/`. Espelho Pages: ASTRO_BASE=/disney/ npm run build
const base = process.env.ASTRO_BASE || '/';

// https://astro.build/config
export default defineConfig({
  site: 'https://florida-familia-board-roteiro-familiar-miami-2udstmz456.openbot.site',
  base,
});
