const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const inputDir = path.join(process.cwd(), "public", "images");
const outputDir = path.join(process.cwd(), "public", "images-webp");

const supported = [".jpg", ".jpeg", ".png"];

async function getFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      files.push(...await getFiles(fullPath));
    } else if (supported.includes(path.extname(entry.name).toLowerCase())) {
      files.push(fullPath);
    }
  }

  return files;
}

async function main() {
  const files = await getFiles(inputDir);

  let originalTotal = 0;
  let optimizedTotal = 0;

  console.log("\nStarting WebP optimization...\n");

  for (const file of files) {
    const relativePath = path.relative(inputDir, file);
    const outputPath = path.join(
      outputDir,
      relativePath.replace(/\.(jpg|jpeg|png)$/i, ".webp")
    );

    fs.mkdirSync(path.dirname(outputPath), { recursive: true });

    const metadata = await sharp(file).metadata();

    const isHero = /hero|about-team/i.test(path.basename(file));
    const maxWidth = isHero ? 1920 : 1448;
    const quality = isHero ? 84 : 80;

    await sharp(file)
      .rotate()
      .resize({
        width: maxWidth,
        withoutEnlargement: true,
      })
      .webp({
        quality,
        effort: 5,
        smartSubsample: true,
      })
      .toFile(outputPath);

    const before = fs.statSync(file).size;
    const after = fs.statSync(outputPath).size;

    originalTotal += before;
    optimizedTotal += after;

    console.log(
      `${path.basename(file)}: ${(before / 1024).toFixed(0)} KB → ${(after / 1024).toFixed(0)} KB`
    );
  }

  console.log("\n------------------------------");
  console.log(`Original: ${(originalTotal / 1024 / 1024).toFixed(2)} MB`);
  console.log(`WebP:     ${(optimizedTotal / 1024 / 1024).toFixed(2)} MB`);
  console.log(
    `Saved:    ${((1 - optimizedTotal / originalTotal) * 100).toFixed(1)}%`
  );
  console.log("------------------------------\n");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
