import test from 'node:test';
import assert from 'node:assert/strict';

import { repairLine, repairSource } from '../scripts/repair-markdown-format.mjs';

test('preserves valid bold and italic Markdown emphasis', () => {
  const source = 'Keep **bold** and *italic* emphasis.';
  assert.equal(repairLine(source), source);
});

test('repairs whitespace inside emphasis without dropping the markup', () => {
  assert.equal(repairLine('Keep ** bold ** and * italic * text.'), 'Keep **bold** and *italic* text.');
});

test('preserves inline code and fenced code', () => {
  assert.equal(repairLine('Run `** not emphasis **` literally.'), 'Run `** not emphasis **` literally.');
  const source = '---\ntitle: test\n---\n\n```md\n** keep as written **\n```\n';
  assert.equal(repairSource(source).source, source);
});

test('does not alter frontmatter while repairing the body', () => {
  const source = '---\ntitle: test\ntags: []\n---\n\nA ** bold ** phrase.';
  const result = repairSource(source);
  assert.equal(result.source, '---\ntitle: test\ntags: []\n---\n\nA **bold** phrase.');
});

test('preserves nested emphasis delimiters without leaking internal tokens', () => {
  const source = '*Martin, **professeur**...*';
  assert.equal(repairLine(source), source);
});

test('converts nested emphasis safely inside HTML blocks', () => {
  assert.equal(
    repairLine('<p>*Martin, **professeur**...*</p>'),
    '<p><em>Martin, <strong>professeur</strong>...</em></p>'
  );
});

test('preserves pre-existing recovery markers and internal-prefix collisions', () => {
  for (const source of [
    'Keep §§MDEMPH0§§ unchanged.',
    'Keep §§MDEMPHINTERNAL0§§ unchanged.'
  ]) {
    assert.equal(repairLine(source), source);
  }
});
