import test from 'node:test';
import assert from 'node:assert/strict';
import { repairLine, repairSource } from '../scripts/repair-markdown-format.mjs';

test('repairs whitespace inside emphasis delimiters', () => {
  assert.equal(repairLine('Це ** привіт **.'), 'Це **привіт**.');
  assert.equal(repairLine('Це **привіт **.'), 'Це **привіт**.');
  assert.equal(repairLine('Це ** привіт**.'), 'Це **привіт**.');
  assert.equal(repairLine('Це * привіт *.'), 'Це *привіт*.');
});

test('converts Markdown emphasis inside simple HTML blocks', () => {
  assert.equal(repairLine('  <p class="fr">**Paris**, *France*</p>'), '  <p class="fr"><strong>Paris</strong>, <em>France</em></p>');
});

test('preserves adjacent valid emphasis spans', () => {
  assert.equal(repairLine('Найважливіші — **атрибутивна** та **предикативна**.'), 'Найважливіші — **атрибутивна** та **предикативна**.');
});

test('does not change inline code', () => {
  assert.equal(repairLine('`** привіт **` і ** привіт **'), '`** привіт **` і **привіт**');
});

test('does not change fenced code', () => {
  const input = ['```md', '** привіт **', '```', '', '** привіт **'].join('\n');
  const expected = ['```md', '** привіт **', '```', '', '**привіт**'].join('\n');
  const repaired = repairSource(input).source;
  assert.equal(repaired, expected);
  assert.equal(repairSource(repaired).source, repaired);
});

test('keeps FR-445 prose as real Markdown paragraphs, not escaped newline text', async () => {
  const fs = await import('node:fs/promises');
  const source = await fs.readFile(new URL('../src/content/fr/cod-coi-cc-position.md', import.meta.url), 'utf8');
  const body = source.split(/^---\\r?\\n[\\s\\S]*?\\r?\\n---\\r?\\n/m)[1] ?? '';
  assert.match(body, /\\n## COD\\n/);
  assert.match(body, /\\n## COI\\n/);
  assert.doesNotMatch(body, /\\\\n/);
});
