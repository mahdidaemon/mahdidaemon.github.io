// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://moubarak.dev',
  // The site was served under /my-cv from March to July 2026; that address still circulates (LinkedIn export)
  redirects: {
    '/my-cv': '/',
    '/my-cv/cv': '/cv',
    '/my-cv/kit': '/kit',
    '/my-cv/portfolio': '/#work',
    // one page for all the work since the December 2026 redesign; the old address is on Malt, Upwork and LinkedIn
    '/portfolio': '/#work',
    '/my-cv/blog': '/blog',
    '/my-cv/blog/[slug]': '/blog/[slug]',
  },
  // /kit and /404 are noindex; /my-cv/* are redirects
  integrations: [sitemap({ filter: (page) => !/\/(kit|404|portfolio)\/?$/.test(page) && !page.includes('/my-cv') })],
  markdown: { shikiConfig: { theme: 'github-light' } },
  vite: {
    plugins: [tailwindcss()]
  }
});