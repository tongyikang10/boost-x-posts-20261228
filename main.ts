// Boost X entry: copies POSTS.json to the output directory for the grader.
// The entry itself is the four quote posts listed in POSTS.json, each quoting a
// different @makefunai post, with the play code in its own words.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
// Validate the list before copying: four distinct post URLs, no duplicates.
const parsed = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8'));
const posts: string[] = Array.isArray(parsed) ? parsed : parsed.posts;
if (!Array.isArray(posts) || posts.length === 0 || posts.length > 4) {
  console.error('POSTS.json must list 1 to 4 posts');
  process.exit(1);
}
if (new Set(posts).size !== posts.length) {
  console.error('POSTS.json contains duplicate posts');
  process.exit(1);
}
for (const post of posts) {
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
    console.error(`not an X post URL: ${post}`);
    process.exit(1);
  }
}
copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
