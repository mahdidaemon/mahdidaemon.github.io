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
    '/my-cv/cv': '/#experience',
    // the CV page became the Experience part of the home page on 2026-12-31
    '/cv': '/#experience',
    '/my-cv/kit': '/kit',
    '/my-cv/portfolio': '/#projects',
    // one page for all the work since the December 2026 redesign; the old address is on Malt, Upwork and LinkedIn
    '/portfolio': '/#projects',
    '/work/local-ai-harness': '/work/agent-harness',
    '/my-cv/blog': '/blog',
    '/my-cv/blog/[slug]': '/blog/[slug]',
  },
  // /kit and /404 are noindex; /my-cv/* are redirects
  integrations: [sitemap({ filter: (page) => !/\/(kit|404|portfolio|cv)\/?$/.test(page) && !page.includes('/my-cv') })],
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } } },
  vite: {
    plugins: [tailwindcss()]
  }
});