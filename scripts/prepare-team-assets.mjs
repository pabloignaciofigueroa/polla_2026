// scripts/prepare-team-assets.mjs
// Toma los 48 PNG de `jugadores_equipos/`, los renombra al `id` kebab del JSON
// y genera WebP optimizados (q=82) + variante @2x. Mantiene el PNG como fallback.
//
// Uso (una vez): npm run assets:teams
//
// Requiere: sharp en devDependencies. Si sharp no está, deja solo los PNG y avisa.

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const SRC_IMG_DIR = path.join(ROOT, "jugadores_equipos");
const SRC_JSON = path.join(ROOT, "equipos_mundial_2026_info.json");
const OUT_DIR = path.join(ROOT, "public", "assets", "equipos", "optimized");
const REPORT_PATH = path.join(ROOT, "public", "assets", "equipos", "asset-report.json");

// Alias explícitos cuando id ↔ filename divergen.
const ALIASES = new Map([
  ["qatar", "Catar"],
  ["arabia-saudita", "arabia_saudi"],
  ["paises-bajos", "Países_Bajos"],
  ["espana", "españa"],
  ["rd-del-congo", "RD_Congo"],
  ["cabo-verde", "cabo_verde"],
]);

function deaccent(s) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function normForCompare(s) {
  return deaccent(s).toLowerCase().replace(/[^a-z0-9]/g, "");
}

async function loadSharp() {
  try {
    const mod = await import("sharp");
    return mod.default ?? mod;
  } catch {
    return null;
  }
}

async function readJsonTeams() {
  const txt = await fs.readFile(SRC_JSON, "utf8");
  const data = JSON.parse(txt);
  if (!Array.isArray(data.equipos)) {
    throw new Error("JSON inválido: falta `equipos`");
  }
  return data.equipos.map((e) => e.id);
}

async function listRawImages() {
  const files = await fs.readdir(SRC_IMG_DIR);
  return files.filter((f) => f.toLowerCase().endsWith(".png"));
}

function resolveFilename(id, files) {
  const alias = ALIASES.get(id);
  if (alias) {
    const want = normForCompare(alias);
    const hit = files.find((f) => normForCompare(path.parse(f).name) === want);
    if (hit) return hit;
  }
  // Estrategias por intentos: id directo, capitalizado, con `_` en vez de `-`,
  // partes capitalizadas, todo case-insensitive y sin acentos.
  const tries = new Set([
    id,
    id.replace(/-/g, "_"),
    id.split("-").map((p) => p[0].toUpperCase() + p.slice(1)).join("_"),
  ]);
  for (const t of tries) {
    const want = normForCompare(t);
    const hit = files.find((f) => normForCompare(path.parse(f).name) === want);
    if (hit) return hit;
  }
  return null;
}

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

function fmtKB(bytes) {
  return (bytes / 1024).toFixed(1) + "KB";
}

async function processOne(sharpMod, srcPath, outBase, log) {
  const buf = await fs.readFile(srcPath);
  const original = buf.byteLength;

  // PNG fallback (copia tal cual).
  const pngOut = `${outBase}.png`;
  await fs.writeFile(pngOut, buf);

  if (!sharpMod) {
    log.warnings.push(
      `sharp no disponible — solo PNG generado para ${path.basename(outBase)}`,
    );
    log.pngFallbacks += 1;
    return { original, optimized: original };
  }

  const img = sharpMod(buf, { failOn: "warning" });
  const meta = await img.metadata();

  // 1x — max 800px (lado mayor), q=82
  const oneX = await sharpMod(buf)
    .resize({
      width: 800,
      height: 800,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 82, effort: 5 })
    .toBuffer();
  await fs.writeFile(`${outBase}.webp`, oneX);

  // 2x — max 1600px, q=82
  const twoX = await sharpMod(buf)
    .resize({
      width: 1600,
      height: 1600,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 82, effort: 5 })
    .toBuffer();
  await fs.writeFile(`${outBase}@2x.webp`, twoX);

  log.webpGenerated += 1;
  log.pngFallbacks += 1;

  return {
    original,
    optimized: oneX.byteLength,
    retina: twoX.byteLength,
    dim: `${meta.width}x${meta.height}`,
  };
}

async function main() {
  const sharpMod = await loadSharp();
  if (!sharpMod) {
    console.warn(
      "[warn] sharp no instalado. Ejecuta: npm i -D sharp\n        Solo se copiarán los PNG (sin WebP).",
    );
  }

  const ids = await readJsonTeams();
  const files = await listRawImages();

  await ensureDir(OUT_DIR);

  const log = {
    totalTeamsInJson: ids.length,
    totalRawImages: files.length,
    webpGenerated: 0,
    pngFallbacks: 0,
    missingTeams: [],
    extraImages: [],
    warnings: [],
    totalSavedKB: 0,
    perTeam: {},
    generatedAt: new Date().toISOString(),
  };

  let totalOriginal = 0;
  let totalOptimized = 0;
  const matched = new Set();

  for (const id of ids) {
    const fname = resolveFilename(id, files);
    if (!fname) {
      log.missingTeams.push(id);
      console.log(`  ✗ ${id.padEnd(28)} — sin imagen`);
      continue;
    }
    matched.add(fname);

    const srcPath = path.join(SRC_IMG_DIR, fname);
    const outBase = path.join(OUT_DIR, id);
    try {
      const r = await processOne(sharpMod, srcPath, outBase, log);
      totalOriginal += r.original;
      totalOptimized += r.optimized;
      log.perTeam[id] = {
        source: fname,
        sizeOriginal: r.original,
        sizeOptimized: r.optimized,
        sizeRetina: r.retina,
        dimensions: r.dim,
      };
      const saved = r.original - r.optimized;
      const pct = ((saved / r.original) * 100).toFixed(0);
      console.log(
        `  ✓ ${id.padEnd(28)} ${fmtKB(r.original).padStart(8)} → ${fmtKB(r.optimized).padStart(8)} (-${pct}%)`,
      );
    } catch (err) {
      log.warnings.push(`${id}: ${err.message ?? String(err)}`);
      console.log(`  ! ${id} — error: ${err.message ?? err}`);
    }
  }

  // Detecta archivos sobrantes (no usados por ningún id).
  for (const f of files) {
    if (!matched.has(f)) log.extraImages.push(f);
  }

  log.totalSavedKB = Math.round((totalOriginal - totalOptimized) / 1024);

  await fs.writeFile(REPORT_PATH, JSON.stringify(log, null, 2));

  console.log("\n— Resumen —");
  console.log(`  Equipos en JSON:   ${log.totalTeamsInJson}`);
  console.log(`  Imágenes raw:      ${log.totalRawImages}`);
  console.log(`  WebP generados:    ${log.webpGenerated}`);
  console.log(`  PNG fallback:      ${log.pngFallbacks}`);
  console.log(`  Equipos faltantes: ${log.missingTeams.length}`);
  console.log(`  Imágenes sobrantes:${log.extraImages.length}`);
  console.log(`  Ahorro total:      ${log.totalSavedKB} KB`);
  console.log(`  Reporte:           ${path.relative(ROOT, REPORT_PATH)}`);

  if (log.missingTeams.length > 0) {
    console.log(`\n  Equipos sin imagen: ${log.missingTeams.join(", ")}`);
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
