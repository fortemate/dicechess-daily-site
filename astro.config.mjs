import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.DICECHESS_DAILY_SITE_ORIGIN || 'https://dicechess-daily.fortemate.com',
  base: process.env.DICECHESS_DAILY_SITE_BASE || '/',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
