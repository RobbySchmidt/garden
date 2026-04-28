#!/usr/bin/env node
/**
 * Lädt 12 Wildgarten-Bilder von Pollinations.ai (Flux) und legt sie in
 * public/images/ ab. Idempotent: vorhandene Dateien werden übersprungen,
 * außer --force ist gesetzt.
 *
 * Aufruf:
 *   node scripts/fetch-images.mjs
 *   node scripts/fetch-images.mjs --force
 */

import { mkdir, writeFile, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = dirname(__dirname);
const OUT_DIR = join(ROOT, "public", "images");

const FORCE = process.argv.includes("--force");

const ASSETS = [
  {
    slug: "hero-meadow",
    width: 1024,
    height: 1024,
    seed: 42,
    prompt:
      "wildflower meadow at golden hour, soft natural light, red poppies and wild herbs, hedgerow in soft blurred background, photorealistic, editorial magazine photography, shallow depth of field, warm muted earth tones",
  },
  {
    slug: "thema-igel",
    width: 1280,
    height: 360,
    seed: 510,
    prompt:
      "close-up of fallen oak leaves and ferns on a forest floor in autumn, golden hour, photorealistic, no animal visible, warm muted earth tones, shallow depth of field",
  },
  {
    slug: "thema-bienen",
    width: 1280,
    height: 360,
    seed: 511,
    prompt:
      "a wild bee insect hotel made of bamboo and drilled wood blocks among flowering herbs, soft natural light, photorealistic, editorial garden photography, warm muted tones",
  },
  {
    slug: "thema-voegel",
    width: 1280,
    height: 360,
    seed: 512,
    prompt:
      "a wooden bird feeder with seeds hanging from a branch in a hedgerow, soft natural light, photorealistic, editorial garden photography, warm muted earth tones",
  },
  {
    slug: "rotkehlchen",
    width: 900,
    height: 900,
    seed: 23,
    prompt:
      "european robin Erithacus rubecula perched on moss-covered branch, soft natural morning light, very shallow depth of field, photorealistic, nature photography, warm muted palette, detailed feathers",
  },
  {
    slug: "igel",
    width: 900,
    height: 900,
    seed: 87,
    prompt:
      "european hedgehog Erinaceus europaeus walking through autumn leaves and ferns, golden hour light, close-up, photorealistic, warm earth tones, soft natural light, shallow depth of field",
  },
  {
    slug: "mauerbiene",
    width: 900,
    height: 900,
    seed: 145,
    prompt:
      "gehörnte Mauerbiene Osmia cornuta on a flowering apple twig, photorealistic macro, soft natural light, shallow depth of field, warm muted earth tones, detailed wings and fur",
  },
  {
    slug: "tagpfauenauge",
    width: 900,
    height: 900,
    seed: 178,
    prompt:
      "european peacock butterfly Aglais io with wings open on a wild meadow flower, photorealistic close-up, soft natural light, shallow depth of field, warm muted palette",
  },
  {
    slug: "zaunkoenig",
    width: 900,
    height: 900,
    seed: 222,
    prompt:
      "european wren Troglodytes troglodytes with raised tail on a small twig in dense undergrowth, soft morning light, very shallow depth of field, photorealistic, nature photography, warm muted palette",
  },
  {
    slug: "erdkroete",
    width: 900,
    height: 900,
    seed: 287,
    prompt:
      "european common toad Bufo bufo on damp earth among wet leaves, golden eyes, soft overcast light, photorealistic close-up, very shallow depth of field, naturalistic earth tones",
  },
  {
    slug: "hummel",
    width: 900,
    height: 900,
    seed: 119,
    prompt:
      "red-tailed bumblebee on a red poppy flower, extreme macro photography, pollen visible on fur, soft warm natural light, very shallow depth of field, photorealistic, editorial",
  },
  {
    slug: "eichhoernchen",
    width: 900,
    height: 900,
    seed: 333,
    prompt:
      "red squirrel Sciurus vulgaris sitting on a moss-covered tree branch holding a nut, soft natural light, very shallow depth of field, photorealistic, nature photography, warm muted earth tones",
  },
];

function buildUrl(asset) {
  const params = new URLSearchParams({
    width: String(asset.width),
    height: String(asset.height),
    model: "flux",
    seed: String(asset.seed),
    nologo: "true",
  });
  return `https://image.pollinations.ai/prompt/${encodeURIComponent(asset.prompt)}?${params}`;
}

async function fileExists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

async function fetchOne(asset) {
  const out = join(OUT_DIR, `${asset.slug}.jpg`);
  if (!FORCE && (await fileExists(out))) {
    console.log(`  skip   ${asset.slug}.jpg (existiert)`);
    return { ok: true, skipped: true };
  }

  const url = buildUrl(asset);
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      console.log(`  fetch  ${asset.slug}.jpg (Versuch ${attempt})…`);
      const res = await fetch(url, { signal: AbortSignal.timeout(120_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 5_000) throw new Error(`zu klein (${buf.length} bytes)`);
      await writeFile(out, buf);
      console.log(`  ok     ${asset.slug}.jpg (${buf.length} bytes)`);
      return { ok: true, skipped: false };
    } catch (err) {
      console.log(`  warn   ${asset.slug}.jpg fehlgeschlagen: ${err.message}`);
      if (attempt === 2) return { ok: false, error: err.message };
    }
  }
  return { ok: false };
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  console.log(`Pollinations → ${OUT_DIR}${FORCE ? " (force)" : ""}`);
  let okCount = 0;
  let skipCount = 0;
  let failCount = 0;
  for (const asset of ASSETS) {
    const r = await fetchOne(asset);
    if (r.ok && r.skipped) skipCount++;
    else if (r.ok) okCount++;
    else failCount++;
  }
  console.log(`\nfertig: ${okCount} neu, ${skipCount} übersprungen, ${failCount} fehlgeschlagen`);
  if (failCount > 0) process.exit(1);
}

main();
