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
    // the repository took the name of its web page on 2027-01-01
    '/work/issue-triage': '/work/agent-loop',
    // the blog and the case studies went offline on 2027-01-01 (last version: git tag blog-archive); each address leads to its project
    '/blog': '/#projects',
    '/blog/a-180b-model-in-a-shoebox': '/work/strata',
    '/blog/browser-agents-at-work-jev': '/work/browsie',
    '/blog/case-study-ai-card-scanner': '/work/piktechs',
    '/blog/case-study-jev-check': '/work/account-state-check',
    '/blog/case-study-piktechs': '/work/piktechs',
    '/blog/claude-skills-that-actually-load': '/work/claude-skill-router',
    '/blog/five-stages-of-ai-grief': '/#projects',
    '/blog/how-i-built-pdfold': '/#projects',
    '/blog/lazy-by-design': '/harness',
    '/blog/one-person-it-department': '/harness',
    '/blog/seven-deadly-sins-of-software': '/#projects',
    '/blog/seven-papers-one-harness': '/harness',
    '/blog/the-great-work-polymarket': '/work/polymarket-up-down-lab',
    '/blog/then-i-bought-a-gpu': '/work/strata',
    '/blog/the-question-at-the-end': '/#projects',
    '/blog/what-i-kept-telling-claude': '/harness',
  },
  // /kit and /404 are noindex; /my-cv/* are redirects
  integrations: [sitemap({ filter: (page) => !/\/(kit|404|portfolio|cv|blog)(\/[^/]*)?\/?$/.test(page) && !page.includes('/my-cv') })],
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } } },
  vite: {
    plugins: [tailwindcss()]
  }
});