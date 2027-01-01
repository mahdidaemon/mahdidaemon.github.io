// Reads projects.json, the only place where projects are written. The order of the file is the order on the site.
// Every page (home, /work/<slug>, CV, llms.txt) comes from it; a missing field or image stops the build.
import { existsSync } from 'node:fs';
import raw from './projects.json';

const list = raw.map((p) => ({ media: [], tags: [], more: [], ...p }));

// The categories: the "Filter" line of the home page. "job" is not on it: those projects are linked from their job, under Experience.
export const groups = [
  { key: 'mine', label: 'My ventures' },
  { key: 'open', label: 'Open source' },
  { key: 'client', label: 'Client work' },
  { key: 'job', label: 'Previous jobs' },
];

// One line of the home page for all the client websites: they are shown on the agency's site, not one by one here.
export const websites = { href: 'https://www.agence-ksur.com/realisations', title: 'Client websites', line: 'Built with KSUR, my agency. Page in French.', date: '2026-11', img: '/work/client-websites-cover.webp', group: 'client' };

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
  // "night": the same picture or film for the dark mode of the site
  for (const m of p.media) if (m.poster && Boolean(m.night) !== Boolean(m.nightPoster)) say('a film with a "night" needs a "nightPoster"');
  if (!p.hidden && !/^\d{4}-\d{2}$/.test(p.date ?? '')) say('"date" must look like "2026-03"');
  if (!p.url && !p.status) say('needs a "url", or a "status" such as "Confidential"');
  for (const f of [p.thumb, p.video, p.poster, ...p.media.flatMap((m) => [m.src, m.poster, m.night, m.nightPoster])]) if (f && !existsSync(`public${f}`)) say(`public${f} does not exist`);
}
if (errors.length) throw new Error(`projects.json:\n  ${errors.join('\n  ')}`);

// newest first; two projects of the same month keep the order of the file
export const projects = list.filter((p) => !p.hidden).sort((a, b) => b.date.localeCompare(a.date));
// on the home page: not the projects made in a job (linked from that job, under Experience), nor the "unlisted" ones (their page stays online)
export const listed = projects.filter((p) => p.group !== 'job' && !p.unlisted);
export const linkLabel = (url) => (url.includes('github.com') ? 'View on GitHub' : `Open ${new URL(url).hostname.replace(/^www\./, '')}`);
