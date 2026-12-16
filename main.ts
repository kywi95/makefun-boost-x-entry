// Boost make.fun's newest posts on X — entrypoint.
// Reads POSTS.json (1-4 X post URLs) and prints them for the grader.
// No network access; runs under Node 22 as `node /bot/main.ts`.
import { readFileSync } from "node:fs";

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };
const listed = Array.isArray(data.posts) ? data.posts.filter((p) => typeof p === "string") : [];

// Keep only well-formed X post addresses, once each, at most four.
const postPattern = /^https:\/\/(?:www\.)?(?:x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
const posts = [...new Set(listed.filter((url) => postPattern.test(url)))].slice(0, 4);
if (posts.length !== listed.length) {
  console.error(`dropped ${listed.length - posts.length} duplicate or malformed post address(es)`);
}

console.log(`make.fun Boost X entry: ${posts.length} post(s)`);
for (const url of posts) console.log(url);
