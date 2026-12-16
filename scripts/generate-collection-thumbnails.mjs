import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const thumbnailWidth = 640;
const imageQuality = 78;
const maxSourceBytes = 8 * 1024 * 1024;
const publicPath = "/images/collection/thumbnails";
const manifestUrl = new URL("../src/lib/collection-previews.json", import.meta.url);
const thumbnailManifestUrl = new URL("../src/lib/collection-thumbnails.json", import.meta.url);
const publicDir = new URL("../public/", import.meta.url);
const outputDir = new URL(`${publicPath.slice(1)}/`, publicDir);
const previews = Object.entries(JSON.parse(await readFile(manifestUrl, "utf8")));
const missingOnly = process.argv.includes("--missing");
let previousThumbnails = {};
try {
  previousThumbnails = JSON.parse(await readFile(thumbnailManifestUrl, "utf8"));
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

async function getSource(source) {
  if (source.startsWith("/images/collection/")) {
    return readFile(new URL(source.slice(1), publicDir));
  }

  const url = new URL(source);
  if (url.protocol !== "https:" || url.username || url.password) {
    throw new Error("Expected a public HTTPS preview URL");
  }

  const response = await fetch(url, { signal: AbortSignal.timeout(8_000) });
  const contentType = response.headers.get("content-type");
  if (!response.ok || !response.body || (contentType && !contentType.startsWith("image/") && contentType !== "application/octet-stream")) {
    await response.body?.cancel();
    throw new Error(`Preview unavailable (HTTP ${response.status})`);
  }

  const chunks = [];
  let size = 0;
  for await (const chunk of response.body) {
    size += chunk.byteLength;
    if (size > maxSourceBytes) throw new Error("Preview exceeds the source size limit");
    chunks.push(chunk);
  }
  return Buffer.concat(chunks, size);
}

await mkdir(outputDir, { recursive: true });

let next = 0;
const generated = {};
const failures = [];
let sourceBytes = 0;
let thumbnailBytes = 0;
let refreshed = 0;
async function generateThumbnails() {
  while (next < previews.length) {
    const [href, source] = previews[next++];
    const previous = previousThumbnails[href];
    if (typeof previous === "string" && /^\/images\/collection\/thumbnails\/[a-f0-9]{20}\.webp$/.test(previous)) {
      try {
        await readFile(new URL(previous.slice(1), publicDir));
        generated[href] = previous;
      } catch {}
    }
    if (missingOnly && generated[href]) continue;

    try {
      const input = await getSource(source);
      const thumbnail = await sharp(input, { limitInputPixels: 25_000_000 })
        .autoOrient()
        .resize({ width: thumbnailWidth, height: thumbnailWidth, fit: "inside", withoutEnlargement: true })
        .webp({ quality: imageQuality })
        .toBuffer();
      const hash = createHash("sha256").update(thumbnail).digest("hex").slice(0, 20);
      const filename = `${hash}.webp`;
      await writeFile(new URL(filename, outputDir), thumbnail);
      generated[href] = `${publicPath}/${filename}`;
      refreshed++;
      sourceBytes += input.byteLength;
      thumbnailBytes += thumbnail.byteLength;
    } catch (error) {
      failures.push(`${href} — ${error.message}`);
    }
  }
}

await Promise.all(Array.from({ length: 4 }, generateThumbnails));
const sorted = Object.fromEntries(previews.flatMap(([href]) => generated[href] ? [[href, generated[href]]] : []));
if (!Object.keys(sorted).length) throw new Error("No collection thumbnails could be generated");
await writeFile(thumbnailManifestUrl, JSON.stringify(sorted, null, 2) + "\n");
console.log(JSON.stringify({ available: Object.keys(sorted).length, refreshed, sourceBytes, thumbnailBytes }));
for (const failure of failures) console.log(failure);
