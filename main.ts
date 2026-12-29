// Boost X bounty entry builder.
// Reads POSTS.json, validates it, and copies it to the output directory.
// Node 22+ standard library only, no network access.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const inputPath = join(here, "POSTS.json");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function fail(message: string): never {
  process.stderr.write(`error: ${message}\n`);
  process.exit(1);
}

function main(): void {
  let raw: string;
  try {
    raw = readFileSync(inputPath, "utf8");
  } catch {
    fail(`cannot read ${inputPath}`);
  }

  let data: unknown;
  try {
    data = JSON.parse(raw!);
  } catch {
    fail("POSTS.json is not valid JSON");
  }

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    fail("POSTS.json must be a JSON object");
  }

  const keys = Object.keys(data as Record<string, unknown>);
  if (keys.length !== 1 || keys[0] !== "posts") {
    fail('POSTS.json must contain exactly one key: "posts"');
  }

  const posts = (data as { posts: unknown }).posts;
  if (!Array.isArray(posts)) {
    fail('"posts" must be an array');
  }
  if (posts.length < 1 || posts.length > 4) {
    fail(`posts must contain 1-4 entries, got ${posts.length}`);
  }

  // X handles are 1-15 chars of [A-Za-z0-9_]; status ids are digits.
  // Anchored, so query strings, fragments, and trailing paths are rejected.
  const pattern = /^https:\/\/x\.com\/[A-Za-z0-9_]{1,15}\/status\/\d+$/;
  for (const post of posts) {
    if (typeof post !== "string" || !pattern.test(post)) {
      fail(`invalid X post URL: ${String(post)}`);
    }
  }

  if (new Set(posts).size !== posts.length) {
    fail("posts must not contain duplicates");
  }

  // Deterministic output: fixed key order, 2-space indent, trailing newline,
  // input order preserved.
  const output = JSON.stringify({ posts }, null, 2) + "\n";

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "POSTS.json"), output, "utf8");

  process.stdout.write(output);
}

main();
