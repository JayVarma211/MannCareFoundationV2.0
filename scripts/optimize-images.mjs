// Generates compressed WebP derivatives for the photo library.
// Originals are never modified. Run: node scripts/optimize-images.mjs
import sharp from "sharp";
import { readdir, mkdir, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("src/assets/images");
const outRoot = path.join(root, "optimized");
const exts = new Set([".jpg", ".jpeg", ".png"]);

function isPartner(rel) {
  const posix = rel.split(path.sep).join("/");
  const base = path.basename(rel).toLowerCase();
  return posix.startsWith("images/") && /^1[1-8]\.png$/.test(base);
}

function widthFor(rel) {
  const posix = rel.split(path.sep).join("/");
  const base = path.basename(rel).toLowerCase();
  if (base.includes("mobile-slide")) return 900;
  if (isPartner(rel)) return 700;
  if (base === "logo.png") return 400;
  if (base === "gpay-qr.jpeg") return 690;
  if (base.startsWith("hero") || /^(aaa|eee|zz|uuu)\.(jpe?g|png)$/.test(base)) return 1600;
  return 1200;
}

function qualityFor(rel) {
  const base = path.basename(rel).toLowerCase();
  if (base === "gpay-qr.jpeg") return 95;
  if (base === "logo.png" || isPartner(rel)) return 92;
  return 78;
}

async function walk(dir, rel = "") {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.name === "optimized") continue;
    const relPath = rel ? path.join(rel, entry.name) : entry.name;
    if (entry.isDirectory()) {
      files.push(...(await walk(path.join(dir, entry.name), relPath)));
    } else if (exts.has(path.extname(entry.name).toLowerCase())) {
      files.push(relPath);
    }
  }
  return files;
}

let done = 0;
let before = 0;
let after = 0;
for (const rel of await walk(root)) {
  const src = path.join(root, rel);
  const info = await stat(src);
  const dest = path.join(outRoot, `${rel}.webp`);
  await mkdir(path.dirname(dest), { recursive: true });
  const width = widthFor(rel);
  let pipeline = sharp(src).rotate();
  if (isPartner(rel)) {
    pipeline = pipeline
      .trim({ threshold: 12 })
      .resize({ width: 700, height: 400, fit: "inside", withoutEnlargement: true });
  } else {
    pipeline = pipeline.resize({ width, withoutEnlargement: true, fit: "inside" });
  }
  await pipeline
    .webp({ quality: qualityFor(rel), effort: 4 })
    .toFile(dest);
  const out = await stat(dest);
  before += info.size;
  after += out.size;
  done += 1;
  console.log(`ok ${rel} -> ${Math.round(out.size / 1024)}KB`);
}

console.log(
  `\n${done} images | ${(before / 1024 / 1024).toFixed(1)}MB -> ${(after / 1024 / 1024).toFixed(1)}MB (${Math.round((1 - after / before) * 100)}% smaller)`
);
