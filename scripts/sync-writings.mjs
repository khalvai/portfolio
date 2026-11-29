// Copies the writing markdown into the site repo so builds are self-contained.
//
// The source folder lives outside this repo, and build environments (like
// Cloudflare) only get this repo. Vendoring the files here keeps the build
// reproducible; re-run this script whenever the source posts change.
//
//   pnpm sync:writings
//   WRITINGS_SOURCE=/path/to/writing pnpm sync:writings

import { cp, mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";

const source =
  process.env.WRITINGS_SOURCE ??
  "/home/khalvai/Programming/Portfolio/src/content/writing";

const target = path.join(process.cwd(), "src/content/writing");

async function collectMarkdown(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const full = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await collectMarkdown(full)));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      files.push(full);
    }
  }

  return files;
}

const files = await collectMarkdown(source);

if (files.length === 0) {
  console.error(`No markdown files found in ${source}`);
  process.exit(1);
}

// Replace the vendored copy so deleted or renamed posts do not linger.
await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });

for (const file of files) {
  await cp(file, path.join(target, path.relative(source, file)));
}

console.log(`Synced ${files.length} post(s) from ${source} to ${target}`);
