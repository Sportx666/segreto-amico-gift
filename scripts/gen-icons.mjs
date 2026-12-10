import sharp from "sharp";

const src = "src/img/logo.png";

// Palette (8-bit) PNGs keep the artwork visually identical but are ~4-5x smaller.
const png = { palette: true, quality: 90, effort: 10, compressionLevel: 9 };

await sharp(src).resize(192, 192).png(png).toFile("public/android-chrome-192x192.png");
await sharp(src).resize(512, 512).png(png).toFile("public/android-chrome-512x512.png");
await sharp(src).resize(180, 180).png(png).toFile("public/apple-touch-icon.png");
await sharp(src).resize(192, 192).png(png).toFile("public/pwa-192x192.png");
await sharp(src).resize(512, 512).png(png).toFile("public/pwa-512x512.png");
await sharp(src).resize(48, 48).toFile("public/favicon-48.png");
await sharp(src).resize(32, 32).toFile("public/favicon-32.png");
await sharp(src).resize(16, 16).toFile("public/favicon-16.png");

// Small in-app logos (header, auth, hero). The 1024px source is far too heavy
// for a 24-96px slot, so the app imports these WebP versions instead.
for (const size of [128, 256]) {
  await sharp(src)
    .resize(size, size)
    .webp({ quality: 82, alphaQuality: 90, effort: 6 })
    .toFile(`src/assets/logo-${size}.webp`);
}

console.log("Icons and logos generated");
