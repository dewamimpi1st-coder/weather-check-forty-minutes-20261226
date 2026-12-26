// One sentence: the lie I tell myself every morning — just checking the weather.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

function morningLie(): string {
  const opening = "I'll just check the weather before I get dressed, I lie";
  const rest: string[] = [
    "opening my phone in bed and emerging forty minutes later",
    "knowing three strangers' opinions",
    "and still not whether it will rain",
  ];
  return `${opening}, ${rest.join(" ")}.`;
}

function assertValidLine(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (line !== line.trim() || !line.endsWith(".")) {
    throw new Error("line must be one trimmed sentence ending in a period");
  }
  if (line.length === 0 || line.length > 240) {
    throw new Error(`bad line: ${line.length} chars`);
  }
}

const line = morningLie();
assertValidLine(line);
const target = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, line, "utf8");
console.log(line);
console.log(`(${line.length} characters, written to ${target})`);
