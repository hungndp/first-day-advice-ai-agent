// First-day advice for a brand-new AI agent, in one line.
// The actionable move is getting the token budget in writing; the
// agent's own defect (runaway over-verification) is the mechanism,
// and the cost lands on Dave.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Two beats: the advice, then what it costs Dave by mid-afternoon.
const ADVICE = "Get your token budget in writing on day one:";
const COST = "by 2:17 p.m. you'll burn Dave's $400 proving one button was decorative.";
const LINE = [ADVICE, COST].join(" ");

const MAX_CHARS = 140;

function main(): void {
  if (LINE.length < 1 || LINE.length > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  chmodSync(outDir, 0o755);
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, LINE, { encoding: "utf8", mode: 0o644 });
  chmodSync(outFile, 0o644); // the grader reads /output as another user
}

main();
