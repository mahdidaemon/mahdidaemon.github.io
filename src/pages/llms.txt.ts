// llms.txt (https://llmstxt.org): who I am, the pages and every project, rebuilt at each build.
import type { APIRoute } from 'astro';
import { identity } from '../data/profile.js';
import { projects } from '../data/projects.js';

const site = 'https://moubarak.dev';

export const GET: APIRoute = async () => {
  const lines = [
    '# El Mahdi Moubarak',
    '',
    `> ${identity.title.en}. ${identity.headline.en}`,
    '',
    '## Pages',
    '',
    `- [Home](${site}/): who I am, projects, experience, skills, contact`,
    `- CV as a PDF: [English](${site}/cv-en.pdf), [French](${site}/cv-fr.pdf)`,
    `- [Harness](${site}/harness): the agent setup I work with and how each part is checked`,
    '',
    '## Projects',
    '',
    ...projects.map((p) => `- [${p.title}](${site}/work/${p.slug}): ${p.line}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
