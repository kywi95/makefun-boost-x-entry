// Boost make.fun's newest posts on X — entrypoint.
// Reads POSTS.json (1-4 X post URLs) and prints them for the grader.
// No network access; runs under Node 22 as `node /bot/main.ts`.
import { readFileSync } from "node:fs";

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };
const posts = Array.isArray(data.posts) ? data.posts.filter((p) => typeof p === "string") : [];

console.log(`make.fun Boost X entry: ${posts.length} post(s)`);
for (const url of posts) console.log(url);
