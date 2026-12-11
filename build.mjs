import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "public");
const outAssets = path.join(outDir, "assets");
const outData = path.join(outDir, "data");

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outAssets, { recursive: true });
fs.mkdirSync(outData, { recursive: true });

const webDir = path.join(root, "web");
for (const entry of fs.readdirSync(webDir)) {
  const src = path.join(webDir, entry);
  if (fs.statSync(src).isFile()) {
    fs.copyFileSync(src, path.join(outDir, entry));
  }
}

for (const asset of ["Logo.png", "count.mp3", "milestone.mp3", "succeed.mp3"]) {
  const src = path.join(root, "assets", asset);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(outAssets, asset));
  }
}

const exSrc = path.join(root, "data", "exercises.json");
if (fs.existsSync(exSrc)) {
  fs.copyFileSync(exSrc, path.join(outData, "exercises.json"));
}

console.log("FitCare static build complete -> public/");
