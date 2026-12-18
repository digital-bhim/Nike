import { readdir, rename, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const directory = path.resolve("public/products");
const files = (await readdir(directory)).filter((file) => file.endsWith(".png"));

for (const file of files) {
  const source = path.join(directory, file);
  const temporary = path.join(directory, `${file}.optimized`);
  const before = (await stat(source)).size;
  await sharp(source).rotate().png({ compressionLevel: 9, adaptiveFiltering: true }).toFile(temporary);
  await rename(temporary, source);
  const after = (await stat(source)).size;
  console.log(`${file}: ${Math.round(before / 1024)} KB -> ${Math.round(after / 1024)} KB`);
}
