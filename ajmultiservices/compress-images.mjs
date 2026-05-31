import sharp from "sharp";
import { readdirSync, statSync } from "fs";
import { join, basename, extname } from "path";

const workDir = "public/work";

const jpgs = readdirSync(workDir).filter((f) => /\.(jpe?g|png)$/i.test(f));

console.log(`Found ${jpgs.length} image(s) to compress…\n`);

for (const file of jpgs) {
  const input  = join(workDir, file);
  const output = join(workDir, basename(file, extname(file)) + ".webp");

  const origSize = statSync(input).size;

  await sharp(input)
    .resize({ width: 1400, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(output);

  const newSize = statSync(output).size;
  const saved = (((origSize - newSize) / origSize) * 100).toFixed(1);

  console.log(`✓ ${file}  →  ${basename(output)}`);
  console.log(`  ${(origSize / 1024 / 1024).toFixed(2)} MB  →  ${(newSize / 1024).toFixed(0)} KB  (${saved}% smaller)\n`);
}

console.log("All done! Update data.ts image paths to .webp and delete the old .jpg files.");
