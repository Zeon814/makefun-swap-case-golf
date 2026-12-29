import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const [f] = readdirSync("/input");
const b = readFileSync(`/input/${f}`);
writeFileSync(`/output/${f.slice(0, -3)}.out`, b.map((c) => ((c | 32) > 96 && (c | 32) < 123 ? c ^ 32 : c)));
