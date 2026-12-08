import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { load } from "js-yaml";

const root = fileURLToPath(new URL("../src/content/fr/", import.meta.url));
const targetSlug = "indirect-speech";
const navigationFields = ["related", "prerequisites", "contrast", "next", "variant"];

function lineNumberAt(source, index) {
  return source.slice(0, index).split("\n").length;
}

test("audit every French article for inbound references to the legacy indirect-speech page", () => {
  const files = readdirSync(root)
    .filter((name) => name.endsWith(".md"))
    .sort();
  assert.equal(files.length, 595, "the audit must cover the complete French article corpus");
  assert.ok(files.includes(targetSlug + ".md"), "the legacy page must exist");

  const inbound = [];
  const mentions = [];

  for (const name of files) {
    if (name === targetSlug + ".md") continue;
    const absolute = join(root, name);
    const source = readFileSync(absolute, "utf8");
    const frontmatter = source.match(/^---\s*\n([\s\S]*?)\n---(?:\s*\n|$)/);
    if (frontmatter) {
      const metadata = load(frontmatter[1]) ?? {};
      for (const field of navigationFields) {
        const values = metadata[field];
        if (Array.isArray(values) && values.includes(targetSlug)) {
          inbound.push({ source: relative(root, absolute), mechanism: "frontmatter:" + field });
        }
      }
    }

    const linkPatterns = [/\]\(([^)]+)\)/g, /href\s*=\s*["']([^"']+)["']/gi];
    for (const pattern of linkPatterns) {
      for (const match of source.matchAll(pattern)) {
        if (match[1].includes(targetSlug)) {
          inbound.push({
            source: relative(root, absolute),
            mechanism: "explicit-link",
            line: lineNumberAt(source, match.index),
            target: match[1],
          });
        }
      }
    }

    for (const match of source.matchAll(/indirect-speech/g)) {
      mentions.push({
        source: relative(root, absolute),
        line: lineNumberAt(source, match.index),
        context: source.split("\n")[lineNumberAt(source, match.index) - 1].trim(),
      });
    }
  }

  const uniqueInbound = [...new Map(
    inbound.map((item) => [JSON.stringify(item), item])
  ).values()];

  console.log("INDIRECT_SPEECH_INBOUND_AUDIT " + JSON.stringify({
    corpusFilesScanned: files.length,
    target: targetSlug,
    inboundLinkCount: uniqueInbound.length,
    inboundLinks: uniqueInbound,
    otherSlugMentions: mentions.filter((item) =>
      !uniqueInbound.some((link) => link.source === item.source)
    ),
  }));

  assert.equal(
    uniqueInbound.some((item) => item.source === targetSlug + ".md"),
    false,
    "the target page itself is not an inbound source"
  );
});
