import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCanonicalIds } from '../scripts/lib/canonical-coverage.mjs';

const contentDir = fileURLToPath(new URL('../src/content/fr/', import.meta.url));

function articleIds(slug) {
  return parseCanonicalIds(fs.readFileSync(path.join(contentDir, `${slug}.md`), 'utf8'));
}

test('FR-609 and FR-610 belong to direct speech and quotation, not quantity agreement', () => {
  assert.deepEqual(articleIds('direct-speech'), ['FR-609']);
  assert.deepEqual(articleIds('quotation'), ['FR-610']);
  assert.deepEqual(articleIds('number-quantifier-agreement'), []);
  assert.deepEqual(articleIds('approximate-quantity-agreement'), []);
});
