import { readFile, readdir, stat, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import { build } from "esbuild";
import ts from "typescript";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const relative = (file) => path.relative(root, file).replaceAll("\\", "/");
const walk = async (dir) => (await Promise.all((await readdir(dir, { withFileTypes: true })).map((entry) => entry.isDirectory() ? walk(path.join(dir, entry.name)) : path.join(dir, entry.name)))).flat();
const reachable = new Set();
const publicFiles = new Set();
const issues = [];
const addAsset = (url) => {
  if (/^(https?:|data:|#)/.test(url)) return;
  const file = path.resolve(root, "public", url.replace(/^\//, ""));
  if (!file.startsWith(path.join(root, "public") + path.sep)) throw new Error(`Asset outside public: ${url}`);
  publicFiles.add(file);
};
const visit = async (file) => {
  if (reachable.has(file)) return;
  reachable.add(file);
  const text = await readFile(file, "utf8");
  for (const match of text.matchAll(/asset\(\s*["']([^"']+)["']|url\(["']?(\/[^"')]+)|%BASE_URL%([^"']+)|file:\s*["']([^"']+)/g)) addAsset(match[1] ?? match[2] ?? match[3] ?? match[4]);
  const imports = file.endsWith(".css") ? [...text.matchAll(/@import\s+["']([^"']+)/g)].map((m) => m[1]) : ts.preProcessFile(text, true).importedFiles.map((item) => item.fileName);
  for (const specifier of imports.filter((name) => name.startsWith("."))) {
    const base = path.resolve(path.dirname(file), specifier);
    const resolved = (await Promise.all([base, `${base}.ts`, `${base}.tsx`, path.join(base, "index.ts")].map(async (candidate) => await stat(candidate).then((s) => s.isFile() ? candidate : null).catch(() => null)))).find(Boolean);
    if (!resolved) issues.push(`Missing import: ${relative(file)} → ${specifier}`);
    else await visit(resolved);
  }
};
await visit(path.join(root, "src/main.tsx"));
await visit(path.join(root, "index.html"));
const bundle = await build({ stdin: { contents: 'export { destinations } from "./src/data/destinations"; export { municipalities, homeHero } from "./src/data/municipalities"; export { coverPhoto } from "./src/data/cover";', resolveDir: root }, bundle: true, write: false, platform: "node", format: "esm", define: { "import.meta.env.BASE_URL": '"/"' }, logLevel: "silent" });
const data = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString("base64")}`);
const photos = [...new Map([data.coverPhoto, data.homeHero, ...data.municipalities.flatMap((m) => [m.hero, m.card]), ...data.destinations.flatMap((p) => [p.hero, ...p.gallery])].filter(Boolean).map((photo) => [photo.id, photo])).values()];
for (const photo of photos) {
  if (!photo.alt.trim() || !photo.caption.trim() || !photo.credit.author.trim()) issues.push(`Incomplete photo: ${photo.id}`);
  addAsset(photo.src);
  const main = await sharp(path.join(root, "public", photo.src)).metadata();
  if (main.width !== photo.width || main.height !== photo.height) issues.push(`Incorrect intrinsic dimensions: ${photo.id}`);
  for (const source of photo.srcSet.split(",")) {
    const [url, descriptor] = source.trim().split(/\s+/);
    addAsset(url);
    const actual = await sharp(path.join(root, "public", url)).metadata();
    if (actual.width !== Number.parseInt(descriptor, 10)) issues.push(`Incorrect srcSet width: ${url}`);
    if (Math.abs(actual.width / actual.height - photo.width / photo.height) > .01) issues.push(`Distorted aspect ratio: ${url}`);
  }
}
for (const place of data.destinations) {
  if (!data.municipalities.some((m) => m.slug === place.municipalitySlug)) issues.push(`Invalid municipality: ${place.slug}`);
  if (place.hero && !place.gallery.some((p) => p.id === place.hero.id)) issues.push(`Hero missing from gallery: ${place.slug}`);
}
for (const file of publicFiles) {
  try { await stat(file); if (/\.(webp|png|jpg)$/i.test(file)) await sharp(file).stats(); }
  catch { issues.push(`Missing or unreadable public asset: ${relative(file)}`); }
}
const logoHash = createHash("sha256").update(await readFile(path.join(root, "public/images/logo.png"))).digest("hex");
if (logoHash !== "d07136c77140cafef61721ba78edf78aaf12ec77f168cf506484f9a81ed76047") issues.push("Official logo has changed");
const originals = {
  "assets-src/san-francisco-portada.jpg": "bad695dde134d11928b0d0a24a1c30aa62d851f17f36be171094d25a4432f618",
  "assets-src/otumba-propias/anden-aereo.jpg": "49b09a95790f026c456a99ddb6d5d7cc0e6f51aeb16c7d510f24311025ffb644",
  "assets-src/otumba-propias/entorno-aereo.jpg": "1bebbcc5358ceec77b192a8566b2aa1309638e37319af076aaf60b6d7ad9a0b9",
  "assets-src/otumba-propias/vista-cenital.jpg": "431e5f91246d95644421c74dfe866a50fa0908d77ed3fa6f46d3d5cc65453d10",
};
for (const [file, expected] of Object.entries(originals)) {
  const actual = createHash("sha256").update(await readFile(path.join(root, file))).digest("hex");
  if (actual !== expected) issues.push(`Original photograph changed: ${file}`);
}
const unusedSource = (await walk(path.join(root, "src"))).filter((f) => !reachable.has(f) && !f.endsWith(".d.ts")).map(relative);
const unusedPublic = (await walk(path.join(root, "public"))).filter((f) => !publicFiles.has(f) && !f.endsWith(".md")).map(relative);
const report = { checkedPhotos: photos.length, checkedPublicAssets: publicFiles.size, issues, unusedSource, unusedPublic };
await mkdir(path.join(root, ".cache/site-audit"), { recursive: true });
await writeFile(path.join(root, ".cache/site-audit/report.json"), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
if (issues.length) process.exitCode = 1;
