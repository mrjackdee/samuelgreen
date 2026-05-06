import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const sourceDir = path.join(process.cwd(), "public", "images", "source");
const outputDir = path.join(process.cwd(), "public", "images", "optimized");

const images = [
  ["greenlogonew.png", "logo-green.png", 640, "png"],
  ["favicon.ico", "favicon.png", 192, "png"],
  ["leadershift-with-rev-samuel-green-5209.jpg", "samuel-leadershift.webp", 1800, "webp"],
  ["21077304_341114433006411_677929698597669733_n.jpg", "samuel-headshot-blue.webp", 900, "webp"],
  ["img_2920.jpg", "samuel-speaking-vest.webp", 900, "webp"],
  ["ame-conference-saturday-0632.jpg", "samuel-ame-conference.webp", 1400, "webp"],
  ["img_9559.jpg", "samuel-workshop.webp", 1600, "webp"],
  ["img_7410.jpg", "conference-tech.webp", 1600, "webp"],
  ["dsc_0240.jpg", "conference-celebration.webp", 1800, "webp"],
  ["2p9a5215.jpg", "event-audience.webp", 1800, "webp"],
  ["4th_district_cec-2-2.jpg", "event-leadership-session.webp", 1800, "webp"],
  ["28648_43873_wisdom.jpg", "wisdom-detail.webp", 1800, "webp"],
  ["38233_desk_gear_5.jpg", "strategy-desk.webp", 1400, "webp"],
  ["asset-25-image-asset.jpeg", "smart-city.webp", 1800, "webp"],
  ["1.1.jpg", "purpose-quote.webp", 1200, "webp"],
  ["asset-10-image-asset.jpeg", "growth-beyond-likes.webp", 900, "webp"],
  ["asset-07-image-asset.jpeg", "joy-reflection.webp", 900, "webp"],
  ["asset-06-image-asset.jpeg", "hope-prayer.webp", 900, "webp"],
  ["asset-08-image-asset.jpeg", "scriptures-goals.webp", 900, "webp"],
  ["asset-09-image-asset.jpeg", "guest-post.webp", 900, "webp"],
  ["asset-04-image-asset.jpeg", "gratitude-note.webp", 1200, "webp"],
  ["static1.squarespace.png", "legacy-logo-social.png", 640, "png"],
  ["asset-24-image-asset.png", "legacy-logo-footer.png", 640, "png"]
];

await fs.mkdir(outputDir, { recursive: true });

for (const [source, target, width, format] of images) {
  const input = path.join(sourceDir, source);
  const output = path.join(outputDir, target);
  const pipeline = sharp(input).rotate().resize({ width, withoutEnlargement: true });

  if (format === "webp") {
    await pipeline.webp({ quality: 82 }).toFile(output);
  } else {
    await pipeline.png({ compressionLevel: 9 }).toFile(output);
  }
}

console.log(`Optimized ${images.length} images into ${outputDir}`);
