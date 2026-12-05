const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const dir = path.join(process.cwd(), "public", "images-webp");

async function main() {
  const files = fs.readdirSync(dir)
    .filter(file => file.toLowerCase().endsWith(".webp"));

  console.log("\nWebP Image Verification\n");

  for (const file of files) {
    const fullPath = path.join(dir, file);

    const metadata = await sharp(fullPath).metadata();
    const size = fs.statSync(fullPath).size;

    console.log(
      `${file.padEnd(28)} ${metadata.width}x${metadata.height} | ${(size / 1024).toFixed(1)} KB | ${metadata.format}`
    );
  }

  console.log(`\nTotal verified: ${files.length}`);
}

main().catch(console.error);
