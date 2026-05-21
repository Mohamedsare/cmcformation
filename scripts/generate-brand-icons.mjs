/**
 * Génère favicon, apple-touch-icon et variantes à partir du logo CMC.
 * Usage : npm run generate:icons
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const src = path.join(root, "public/images/domaine-formation/logo.png");
const brandDir = path.join(root, "public/brand");
const appDir = path.join(root, "app");

await mkdir(brandDir, { recursive: true });

const sizes = [
  { file: path.join(brandDir, "icon-32.png"), app: path.join(appDir, "icon.png"), size: 32 },
  { file: path.join(brandDir, "icon-192.png"), size: 192 },
  { file: path.join(brandDir, "apple-icon-180.png"), app: path.join(appDir, "apple-icon.png"), size: 180 },
];

for (const { file, app, size } of sizes) {
  const pipeline = sharp(src)
    .resize(size, size, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 0 } })
    .png({ compressionLevel: 9 });
  await pipeline.toFile(file);
  if (app) {
    await sharp(file).toFile(app);
  }
}

console.log("Icônes générées : public/brand/, app/icon.png, app/apple-icon.png");
