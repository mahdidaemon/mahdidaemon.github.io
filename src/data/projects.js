// Reads projects.json, the only place where projects are written. The order of the file is the order on the site.
// Every page (home, /work/<slug>, CV, llms.txt) comes from it; a missing field or image stops the build.
import { existsSync } from 'node:fs';
import raw from './projects.json';

const list = raw.map((p) => ({ media: [], tags: [], more: [], ...p }));

// The categories: the "Filter" line of the home page. "job" is not on it: those projects are linked from their job, under Experience.
export const groups = [
  { key: 'mine', label: 'My ventures' },
  { key: 'open', label: 'Open source', more: { label: 'More on GitHub', href: 'https://github.com/mahdidaemon?tab=repositories' } },
  { key: 'client', label: 'Client work', more: { label: 'More client sites', href: 'https://www.agence-ksur.com/realisations' } },
  { key: 'job', label: 'Previous jobs' },
];

const errors = [];
const seen = new Set();
for (const p of list) {
  const say = (m) => errors.push(`${p.slug ?? p.title ?? '(no slug)'}: ${m}`);
  for (const k of ['slug', 'title', 'line', 'group', 'kind', 'role', 'thumb', 'thumbAlt', 'description']) if (!p[k]) say(`"${k}" is missing`);
  if (seen.has(p.slug)) say('this slug is used twice');
  seen.add(p.slug);
  if (!groups.some((g) => g.key === p.group)) say(`unknown group "${p.group}"`);
  if (Boolean(p.problem) !== Boolean(p.built?.length)) say('"problem" and "built" go together');
  if (p.video && !p.poster) say('a "video" needs a "poster"');
  for (const m of p.media) if (!m.src || !m.label) say('each "media" needs a "label" and a "src"');
  if (!p.hidden && !/^\d{4}-\d{2}$/.test(p.date ?? '')) say('"date" must look like "2026-03"');
  if (!p.url && !p.status) say('needs a "url", or a "status" such as "Confidential"');
  for (const f of [p.thumb, p.video, p.poster, ...p.media.flatMap((m) => [m.src, m.poster])]) if (f && !existsSync(`public${f}`)) say(`public${f} does not exist`);
}
if (errors.length) throw new Error(`projects.json:\n  ${errors.join('\n  ')}`);

// newest first; two projects of the same month keep the order of the file
export const projects = list.filter((p) => !p.hidden).sort((a, b) => b.date.localeCompare(a.date));
export const linkLabel = (url) => (url.includes('github.com') ? 'View on GitHub' : `Open ${new URL(url).hostname.replace(/^www\./, '')}`);
