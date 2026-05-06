import { cp, mkdir, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, resolve } from "node:path";

const src = resolve(process.cwd(), "..", "icons");
const dst = resolve(process.cwd(), "public", "icons");

if (!existsSync(src)) {
  console.warn(`[sync-icons] source ${src} missing — skipping`);
  process.exit(0);
}

await mkdir(dst, { recursive: true });
await cp(src, dst, { recursive: true, force: true });
const count = (await readdir(dst)).length;
console.log(`[sync-icons] copied ${count} files -> ${dst}`);
