// cat-review-01: a program that writes one line — the review a cat would
// write about its human's life choices — to /output/entry.txt.
//
// The line is fixed and deterministic: the same review every run, so the
// judge sees exactly the text below. It is one line, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

// The review, in the cat's own voice. Career, hours, money and
// relationships all judged by feline priorities: warmth, food, and a
// human who is never on time for dinner.
const REVIEW =
  "He picked the later hours, the smaller flat and the girlfriend who sneezes at me, and still expects me to wait for dinner. The sunbeam was free. One star.";

const OUT_PATH = "/output/entry.txt";

function main(): void {
  // The grader reads /output as another user, so everything the program
  // creates must be world-readable. Setting the umask (never chmod: the
  // sandbox directory is not ours to chmod) makes the file 0644 and any
  // directory it creates 0755.
  process.umask(0o022);
  const chars = [...REVIEW];
  if (chars.length < 1 || chars.length > 199) {
    throw new Error(`review must be 1-199 characters, got ${chars.length}`);
  }
  if (REVIEW.includes("\n") || REVIEW.trim() !== REVIEW) {
    throw new Error("review must be a single non-blank line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, REVIEW, "utf8");
}

main();
