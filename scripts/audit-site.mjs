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
addAsset("images/logo.png"); // Protected official master, retained alongside its web derivative.
const bundle = await build({ stdin: { contents: 'export { photographs } from "./src/data/portfolio";', resolveDir: root }, bundle: true, write: false, platform: "node", format: "esm", define: { "import.meta.env.BASE_URL": '"/"' }, logLevel: "silent" });
const data = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString("base64")}`);
const photos = data.photographs;
const manifest = JSON.parse(await readFile(path.join(root, "content/photographs.json"), "utf8"));
const ids = new Set();
for (const photo of photos) {
  if (ids.has(photo.id)) issues.push(`Duplicate photo: ${photo.id}`);
  ids.add(photo.id);
  if (!photo.alt.trim() || !photo.location.trim() || !Number.isFinite(photo.order)) issues.push(`Incomplete photo: ${photo.id}`);
  if (!manifest.some((item) => item.id === photo.id)) issues.push(`Missing master entry: ${photo.id}`);
  for (const format of ["webp", "avif"]) {
    if (!photo.sources[format].length) issues.push(`Missing responsive format: ${photo.id}`);
    for (const source of photo.sources[format]) {
      addAsset(source.file);
      const actual = await sharp(path.join(root, "public", source.file)).metadata();
      if (actual.width !== source.width || actual.height !== source.height || actual.format !== (format === "avif" ? "heif" : format)) issues.push(`Incorrect source metadata: ${source.file}`);
      if (Math.abs(actual.width / actual.height - photo.width / photo.height) > .01) issues.push(`Distorted aspect ratio: ${source.file}`);
    }
  }
}
for (const file of publicFiles) {
  try { await stat(file); if (/\.(webp|avif|png|jpg)$/i.test(file)) await sharp(file).stats(); }
  catch { issues.push(`Missing or unreadable public asset: ${relative(file)}`); }
}
const logoHash = createHash("sha256").update(await readFile(path.join(root, "public/images/logo.png"))).digest("hex");
if (logoHash !== "d07136c77140cafef61721ba78edf78aaf12ec77f168cf506484f9a81ed76047") issues.push("Official logo has changed");
const originals = {
  "assets-src/xala-propias/paisaje-0022-actualizado.jpg": "c30ad18736e3de5efa3e910109582ddecedbdfe1bc755085b7981324eaa62378",
  "assets-src/teotihuacan-propias/globos-piramide-0039.jpg": "546ffe480a0219e41edd6d17295b2e60bf44375f45a80519dd72c6d440ac6ee1",
  "assets-src/xala-propias/paisaje-0022.jpg": "e97baec98e47ea97a386b18fbc97ff017dc81b4a98f8abfae597c4ff87593a5b",
  "assets-src/xala-propias/letras-0037.jpg": "715183d615231e324a51fc3b33a6ed3ad66c3710c8493590dcb346e548eac302",
  "assets-src/teotihuacan-propias/globos-piramide-0049.jpg": "38932137cee4df86c82d640142e2d8fc076267b2c92dc8dae1eced42fbcda472",
  "assets-src/teotihuacan-propias/amanecer-piramide-0045.jpg": "678b757a95efbb5738ffc9353cae30b12edd29cc90db4f8b288498e737b677b8",
  "assets-src/teotihuacan-propias/globos-sol-0077.jpg": "dbec221c7003e222de5039ed835c7e866160de677b56d98da19895db4874a305",
  "assets-src/villa-cristo-rey-letras.jpg": "ed8485413b5300ffd00850aa790b27476486e6bc7b413264e2634150a355ae5d",
  "assets-src/teotihuacan-globos.jpg": "d64db57750c4faedcdb1f16550536412452863659b474eccea71b5c676a6a7b1",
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
