import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const contentDir = fileURLToPath(new URL('../src/content/fr/', import.meta.url));

test('canonical capitalization article preserves the Ukrainian-L1 contrast from its legacy overview', () => {
  const source = fs.readFileSync(path.join(contentDir, 'capitalization.md'), 'utf8');
  assert.match(source, /^contrastive_uk: high$/m);
  assert.match(source, /^## Український контраст$/m);
  assert.match(source, /un Français/);
  assert.match(source, /француз/);
  assert.match(source, /lundi/);
  assert.match(source, /Académie française/);
});
