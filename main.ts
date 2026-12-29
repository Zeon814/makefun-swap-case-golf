import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const [file] = readdirSync(inDir);
const buf = readFileSync(`${inDir}/${file}`);

for (let i = 0; i < buf.length; i++) {
  const b = buf[i];
  const lower = b | 32;
  if (lower >= 97 && lower <= 122) {
    buf[i] = b ^ 32;
  }
}

writeFileSync(`${outDir}/${file.slice(0, -3)}.out`, buf);
