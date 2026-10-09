// Prepares gallery photos. Put the original photos (jpg/png/webp) in photos-original/, named like
// work-1.jpg, then run `npm run images`. It writes:
//   public/work/<name>.webp          1400 px, used in the enlarged view
//   public/img/<name>-480.webp/-960.webp   used in the gallery grid
// Then list the photos in src/site.ts (projects).
import sharp from "sharp";
import { readdirSync, mkdirSync, existsSync } from "fs";
import { join, basename, extname } from "path";

const srcDir = "photos-original";
if (!existsSync(srcDir)) {
  console.log(`Create a ${srcDir}/ folder with the original photos first.`);
  process.exit(0);
}
mkdirSync("public/work", { recursive: true });
mkdirSync("public/img", { recursive: true });

const files = readdirSync(srcDir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
for (const file of files) {
  const name = basename(file, extname(file));
  const input = join(srcDir, file);
  await sharp(input).rotate().resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`public/work/${name}.webp`);
  for (const w of [480, 960]) {
    await sharp(input).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 74 }).toFile(`public/img/${name}-${w}.webp`);
  }
  console.log(`✓ ${file}`);
}
console.log(`Done: ${files.length} photo(s).`);
