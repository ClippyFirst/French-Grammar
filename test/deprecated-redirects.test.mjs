import test from 'node:test';
import assert from 'node:assert/strict';
import { deprecatedRedirectFor } from '../src/lib/pages.mjs';

const canonical = {
  id: 'articles-definite.md',
  data: { category: 'nouns', status: 'release-ready', related: [] },
};
const legacy = {
  id: 'definite-articles.md',
  data: { category: 'nouns', status: 'deprecated', related: ['articles-definite'] },
};

test('deprecated article with one canonical related target redirects to it', () => {
  assert.equal(deprecatedRedirectFor([canonical, legacy], legacy), '/fr/nouns/articles-definite/');
});

test('deprecated article without one unambiguous target is not redirected', () => {
  const ambiguous = {
    ...legacy,
    data: { ...legacy.data, related: ['articles-definite', 'articles-indefinite'] },
  };
  assert.equal(deprecatedRedirectFor([canonical, legacy], ambiguous), null);
});

test('non-deprecated article is never redirected by the legacy-route helper', () => {
  assert.equal(deprecatedRedirectFor([canonical, legacy], canonical), null);
});

test('deprecated clothing contrast redirects only after its canonical owner is identified', () => {
  const clothingOwner = {
    id: 'body-parts-definite-contrast.md',
    data: { category: 'Контрастивна граматика', status: 'review', related: [] },
  };
  const clothingLegacy = {
    id: 'clothes-definite-contrast.md',
    data: {
      category: 'Контрастивна граматика',
      status: 'deprecated',
      related: ['body-parts-definite-contrast'],
    },
  };
  assert.equal(
    deprecatedRedirectFor([clothingOwner, clothingLegacy], clothingLegacy),
    '/fr/contrastive-grammar/body-parts-definite-contrast/',
  );
});
