import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';

const contentRoot = path.join(process.cwd(), 'src', 'content', 'fr');

function collectMarkdownFiles(dir, relative = '') {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const absolute = path.join(dir, entry.name);
    const child = path.posix.join(relative, entry.name);
    if (entry.isDirectory()) files.push(...collectMarkdownFiles(absolute, child));
    else if (entry.isFile() && /\.mdx?$/.test(entry.name)) files.push({ absolute, relative: child });
  }
  return files;
}

test('French content contains no unresolved historical emphasis markers', () => {
  const unresolved = collectMarkdownFiles(contentRoot)
    .filter(file => /§§MDEMPH\d+§§/.test(fs.readFileSync(file.absolute, 'utf8')))
    .map(file => file.relative);
  assert.deepEqual(unresolved, []);
});
