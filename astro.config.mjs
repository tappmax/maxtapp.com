import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

const base = process.env.SITE_BASE_PATH || '/';
const prefix = base.replace(/\/$/, '');

export default defineConfig({
  site: 'https://maxtapp.com',
  base,
  output: 'static',
  trailingSlash: 'always',
  integrations: [react()],
  redirects: {
    '/portfolio': { destination: `${prefix}/projects/`, status: 301 },
    '/works': { destination: `${prefix}/projects/`, status: 301 },
    '/work': { destination: `${prefix}/projects/`, status: 301 },
    '/contact': { destination: `${prefix}/about/#contact`, status: 301 },
  },
});
