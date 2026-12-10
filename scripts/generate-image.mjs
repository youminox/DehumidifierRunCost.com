#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for DehumidifierRunCost.com
 * STRICT RULE: ONLY runs for items with type === "transactional" and requiresImage === true.
 * Calls Supabase Edge Function `dehumidifierruncost-images` (gpt-image-2.5-flare, quality="low", output_format="webp"),
 * optimizes via `sharp` to strictly < 100 KB (< 102,400 bytes), and enforces anti-similarity in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/dehumidifierruncost-images";
const TOKEN = "drc-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

export function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return {};
  try {
    return JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
  } catch {
    return {};
  }
}

export function saveUsedPrompts(map) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(map, null, 2) + "\n", "utf8");
}

function buildUniquePrompt(planItem, usedPrompts) {
  const b = planItem.uniqueVisualBrief || {};
  const existingSignatures = new Set(
    Object.values(usedPrompts).map((u) => `${u.setting}|${u.lighting}|${u.cameraAngle}`)
  );

  let setting = b.setting || "finished suburban basement";
  let lighting = b.lighting || "crisp 4500K neutral indoor LED lighting";
  let cameraAngle = b.cameraAngle || "35mm documentary eye-level framing";
  const palette = b.palette || "matte white enamel, brushed steel, slate gray";
  const subject = b.subject || planItem.amazonProductFocus || "residential dehumidifier";
  const action = b.action || "operating steadily beside a floor drain";

  const sig = `${setting}|${lighting}|${cameraAngle}`;
  if (existingSignatures.has(sig)) {
    const idx = Object.keys(usedPrompts).length + 1;
    const altAngles = [
      "45-degree editorial room perspective",
      "close-up three-quarter hardware angle",
      "wide interior utility corner framing",
      "low-angle floor-level perspective",
    ];
    cameraAngle = `${altAngles[idx % altAngles.length]} (variant-${idx})`;
  }

  const prompt = `${subject} ${action} inside a ${setting}, ${lighting}, color palette: ${palette}, ${cameraAngle}.`;
  return {
    prompt,
    meta: { subject, action, setting, lighting, palette, cameraAngle },
  };
}

async function compressUnder100KB(rawBuffer, outPath) {
  const widths = [768, 720, 640];
  const qualities = [72, 62, 52, 42, 34];

  for (const width of widths) {
    for (const quality of qualities) {
      const buf = await sharp(rawBuffer)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality, effort: 6 })
        .toBuffer();
      if (buf.length < MAX_BYTES) {
        fs.writeFileSync(outPath, buf);
        const meta = await sharp(buf).metadata();
        return { bytes: buf.length, width: meta.width || width, height: meta.height || 512 };
      }
    }
  }
  throw new Error(`Could not compress image under ${MAX_BYTES} bytes for ${outPath}`);
}

export async function ensureTransactionalImage(planItem) {
  if (planItem.type !== "transactional" || planItem.requiresImage !== true) {
    throw new Error(`FORBIDDEN: Attempted to generate image for non-transactional item: ${planItem.slug}`);
  }

  const outPath = path.join(OUT_DIR, `${planItem.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const stat = fs.statSync(outPath);
    if (stat.size > 0 && stat.size < MAX_BYTES) {
      const meta = await sharp(outPath).metadata();
      return {
        publicPath: `/images/articles/${planItem.slug}.webp`,
        bytes: stat.size,
        width: meta.width || 768,
        height: meta.height || 512,
        cached: true,
      };
    }
  }

  const usedPrompts = loadUsedPrompts();
  const { prompt, meta } = buildUniquePrompt(planItem, usedPrompts);

  let data = null;
  let lastErr = null;
  for (let attempt = 1; attempt <= 6; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-drc-token": TOKEN,
        },
        body: JSON.stringify({
          slug: planItem.slug,
          prompt,
          size: "landscape",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json?.b64_json) {
        data = json;
        break;
      }
      lastErr = `${json?.error || res.status}`;
      const waitMs = res.status === 429 || String(lastErr).includes("Rate limit")
        ? Math.min(15000, 1500 * attempt)
        : 1000 * attempt;
      await new Promise((r) => setTimeout(r, waitMs));
    } catch (err) {
      lastErr = err.message;
      await new Promise((r) => setTimeout(r, 1500 * attempt));
    }
  }

  if (!data?.b64_json) {
    throw new Error(`Image API failed for ${planItem.slug}: ${lastErr}`);
  }

  const rawBuffer = Buffer.from(data.b64_json, "base64");
  const compressed = await compressUnder100KB(rawBuffer, outPath);

  usedPrompts[planItem.slug] = {
    ...meta,
    prompt,
    bytes: compressed.bytes,
    createdAt: new Date().toISOString(),
  };
  saveUsedPrompts(usedPrompts);

  return {
    publicPath: `/images/articles/${planItem.slug}.webp`,
    bytes: compressed.bytes,
    width: compressed.width,
    height: compressed.height,
    cached: false,
  };
}

// CLI mode: node scripts/generate-image.mjs <slug>
if (import.meta.url === `file://${process.argv[1]}`) {
  const slugArg = process.argv[2];
  if (!slugArg) {
    console.error("Usage: node scripts/generate-image.mjs <slug>");
    process.exit(1);
  }
  const plan = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "seo-plan.json"), "utf8"));
  const item = plan.find((p) => p.slug === slugArg);
  if (!item) {
    console.error("Slug not found in seo-plan.json:", slugArg);
    process.exit(1);
  }
  ensureTransactionalImage(item)
    .then((r) => console.log("OK:", r))
    .catch((err) => {
      console.error("ERROR:", err.message);
      process.exit(1);
    });
}
