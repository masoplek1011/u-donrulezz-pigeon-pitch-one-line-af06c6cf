import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const PITCH =
  "Investors, we're Splat Capital: ten thousand pigeons selling precision deposits on luxury cars — zero ad spend, and every Tesla downtown already wears our logo.";

const rawDir = process.env.MAKEFUN_OUTPUT_DIR;

if (rawDir !== undefined && rawDir.trim() === "") {
  process.exit(1);
}

const target = rawDir === undefined ? "/output/entry.txt" : join(rawDir, "entry.txt");

if (
  PITCH.length < 1 ||
  PITCH.length > 200 ||
  PITCH.trim() === "" ||
  PITCH.includes("\n")
) {
  process.exit(1);
}

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, PITCH, "utf8");
