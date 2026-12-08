import { canonicalCategory } from '../data/categories.mjs';

export function sitePath(path = '/') {
  const clean = '/' + String(path).replace(/^\/+/, '');
  const base = (import.meta.env?.BASE_URL ?? '/').replace(/\/$/, '');
  return base + (clean === '/' ? '/' : clean);
}

export function slugFromId(id) {
  return id.replace(/\\/g, '/').split('/').pop().replace(/\.(md|mdx)$/, '');
}

export function sectionsFor(all, categories) {
  return categories.map((c) => ({
    id: 'h-' + c.key,
    catUk: c.uk,
    topics: all
      .filter((e) => e.data.status !== 'deprecated' && canonicalCategory(e.data.category) === c.key)
      .sort((a, b) => a.data.order - b.data.order)
      .map((e) => ({ href: sitePath('/fr/' + c.key + '/' + slugFromId(e.id) + '/'), title: e.data.title_uk, desc: e.data.description_uk })),
  })).filter((s) => s.topics.length > 0);
}

export function deprecatedRedirectFor(all, entry) {
  if (entry.data.status !== 'deprecated') return null;
  const refs = entry.data.related || [];
  // Every declared reference must resolve; never ignore a dangling or extra target.
  if (refs.length !== 1) return null;
  const targets = relatedFor(all, entry.data.category, refs);
  return targets.length === 1 ? targets[0].href : null;
}

export function catCountsFor(all) {
  const counts = {};
  for (const e of all) {
    if (e.data.status === 'deprecated') continue;
    const category = canonicalCategory(e.data.category);
    counts[category] = (counts[category] || 0) + 1;
  }
  return counts;
}

export function topicsFor(all, category) {
  const canonical = canonicalCategory(category);
  return all.filter((e) => e.data.status !== 'deprecated' && canonicalCategory(e.data.category) === canonical)
    .sort((a, b) => a.data.order - b.data.order)
    .map((e) => ({ title: e.data.title_uk, desc: e.data.description_uk, href: sitePath('/fr/' + canonical + '/' + slugFromId(e.id) + '/') }));
}

export function tocFromHeadings(headings) {
  return headings.filter((h) => h.depth === 2 || h.depth === 3).map((h) => ({ id: h.slug, text: h.text }));
}

export function relatedFor(all, category, refs) {
  const canonical = canonicalCategory(category);
  return refs.map((ref) => {
    const slash = ref.indexOf('/');
    if (slash === -1) {
      const matches = all.filter((e) => e.data.status !== 'deprecated' && slugFromId(e.id) === ref);
      return matches.length === 1 ? matches[0] : undefined;
    }
    const rcat = canonicalCategory(ref.slice(0, slash));
    const rslug = ref.slice(slash + 1);
    return all.find((e) => e.data.status !== 'deprecated' && slugFromId(e.id) === rslug && canonicalCategory(e.data.category) === rcat);
  }).filter(Boolean).map((e) => ({
    title_uk: e.data.title_uk, title_fr: e.data.title_fr, description_uk: e.data.description_uk,
    href: sitePath('/fr/' + canonicalCategory(e.data.category) + '/' + slugFromId(e.id) + '/'),
  }));
}
