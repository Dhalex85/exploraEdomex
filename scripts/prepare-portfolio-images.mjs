import sharp from "sharp";
import { readFile, mkdir, writeFile, stat } from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";

const root = path.resolve(import.meta.dirname, "..");
// Transparent web derivative; the official PNG is never overwritten.
await sharp(path.join(root, "public/images/logo.png")).resize({ width: 660 }).webp({ quality: 90 }).toFile(path.join(root, "public/images/logo-web.webp"));
const photographs = JSON.parse(await readFile(path.join(root, "content/photographs.json"), "utf8"));
const ids = new Set();
const generated = [];
for (const photo of photographs) {
  if (photo.published === false) continue;
  if (!/^[a-z0-9-]+$/.test(photo.id) || ids.has(photo.id)) throw new Error(`Invalid or duplicate id: ${photo.id}`);
  ids.add(photo.id);
  if (!photo.alt?.trim() || !photo.location?.trim()) throw new Error(`Missing alt/location: ${photo.id}`);
  const input = path.resolve(root, photo.master);
  if (!input.startsWith(path.join(root, "assets-src") + path.sep)) throw new Error(`Master must stay inside assets-src: ${photo.id}`);
  const bytes = await readFile(input);
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  const metadata = await sharp(bytes).metadata();
  const originalWidth = metadata.autoOrient?.width ?? metadata.width;
  const originalHeight = metadata.autoOrient?.height ?? metadata.height;
  const widths = [...new Set([320, 640, 1200, 1920, 2560].filter((w) => w < originalWidth).concat(Math.min(originalWidth, 2560)))];
  const output = path.join(root, "public/images/portfolio", photo.id);
  await mkdir(output, { recursive: true });
  const sources = { webp: [], avif: [] };
  for (const width of widths) {
    for (const format of ["webp", "avif"]) {
      const file = `images/portfolio/${photo.id}/${photo.id}-${width}.${format}`;
      const target = path.join(root, "public", file);
      // Cache by source digest, so later builds never touch masters or redo unchanged work.
      const cache = path.join(root, ".cache/portfolio-images", `${photo.id}-${width}-${format}.source`);
      const cached = await readFile(cache, "utf8").catch(() => "");
      if (cached !== sha256 || !await stat(target).catch(() => false)) {
        let image = sharp(bytes).rotate().resize({ width, withoutEnlargement: true });
        image = format === "avif" ? image.avif({ quality: 62, effort: 4 }) : image.webp({ quality: 84, effort: 5 });
        await image.toFile(target);
        await mkdir(path.dirname(cache), { recursive: true });
        await writeFile(cache, sha256);
      }
      sources[format].push({ file, width, height: Math.round(width * originalHeight / originalWidth) });
    }
  }
  const { master: _master, ...fields } = photo;
  generated.push({ ...fields, width: sources.webp.at(-1).width, height: sources.webp.at(-1).height, sources });
  console.log(`${photo.id}: ${widths.join(", ")} px · WebP + AVIF`);
}
await mkdir(path.join(root, "src/data/generated"), { recursive: true });
await writeFile(path.join(root, "src/data/generated/photographs.json"), JSON.stringify(generated, null, 2) + "\n");
const cover = [...photographs].sort((a, b) => a.order - b.order).find((photo) => photo.featured && photo.published !== false);
if (cover) await sharp(path.resolve(root, cover.master)).rotate().resize(1200, 630, { fit: "cover" }).jpeg({ quality: 85 }).toFile(path.join(root, "public/images/portfolio/social.jpg"));
