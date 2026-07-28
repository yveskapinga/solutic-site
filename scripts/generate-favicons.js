const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

const inputPath = path.join(__dirname, "..", "public", "logo-solutic.png");
const publicDir = path.join(__dirname, "..", "public");
const appDir = path.join(__dirname, "..", "app");

const publicSizes = [
  { name: "favicon-16x16.png", size: 16 },
  { name: "favicon-32x32.png", size: 32 },
  { name: "apple-touch-icon.png", size: 180 },
  { name: "android-chrome-192x192.png", size: 192 },
  { name: "android-chrome-512x512.png", size: 512 },
];

async function writePng(outputPath, size) {
  await sharp(inputPath)
    .resize(size, size, {
      fit: "contain",
      background: { r: 255, g: 255, b: 255, alpha: 0 },
    })
    .png()
    .toFile(outputPath);
}

async function generateFavicons() {
  try {
    // Remove the default Next.js favicon if present — it overrides public icons.
    const defaultFavicon = path.join(appDir, "favicon.ico");
    if (fs.existsSync(defaultFavicon)) {
      fs.unlinkSync(defaultFavicon);
      console.log("Removed default app/favicon.ico");
    }

    for (const { name, size } of publicSizes) {
      await writePng(path.join(publicDir, name), size);
      console.log(`Generated ${name}`);
    }

    await writePng(path.join(publicDir, "favicon.ico"), 32);
    console.log("Generated favicon.ico");

    // App Router file conventions (used by Next.js metadata / tab icon)
    await writePng(path.join(appDir, "icon.png"), 32);
    console.log("Generated app/icon.png");
    await writePng(path.join(appDir, "apple-icon.png"), 180);
    console.log("Generated app/apple-icon.png");

    console.log("All favicons generated successfully!");
  } catch (error) {
    console.error("Error generating favicons:", error);
    process.exit(1);
  }
}

generateFavicons();
