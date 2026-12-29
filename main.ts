import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const [f] = readdirSync("/input");
const b = readFileSync(`/input/${f}`);
writeFileSync(`/output/${f.slice(0, -3)}.out`, b.map((c) => (c | 32) >= 97 && (c | 32) <= 122 ? c ^ 32 : c));
