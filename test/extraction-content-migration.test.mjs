import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const contentDir = fileURLToPath(new URL('../src/content/fr/', import.meta.url));
const article = fs.readFileSync(path.join(contentDir, 'extraction-constructions.md'), 'utf8');

test('canonical extraction overview preserves unique diagnostics from the legacy overview', () => {
  assert.match(article, /Quel livre est-ce que tu as acheté/);
  assert.match(article, /Le projet dont je parle/);
  assert.match(article, /La personne à laquelle je parle/);
  assert.match(article, /Il est plus grand que je ne le pensais/);
  assert.match(article, /Quand est-ce que tu viens/);
  assert.match(article, /## Типові помилки/);
  assert.match(article, /Короткий тест/);
  assert.match(article, /Саме Марія прийшла/);
});
