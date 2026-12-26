// One sentence: the lie I tell myself every morning — just checking the weather.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

function morningLie(): string {
  const lie = "I'll just check the weather before I get dressed, I lie";
  const detour = "opening my phone in bed and emerging forty minutes later";
  const cost = "knowing three strangers' opinions";
  const twist = "and still not whether it will rain";
  return `${lie}, ${detour} ${cost} ${twist}.`;
}

const line = morningLie();
if (line.includes("\n") || line.length > 240) throw new Error(`bad line: ${line.length} chars`);
const target = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, line, "utf8");
console.log(line);
console.log(`(${line.length} characters, written to ${target})`);
