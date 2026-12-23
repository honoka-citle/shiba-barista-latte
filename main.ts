import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Copies the bundled picture — a shiba inu barista in apron and bow
// tie pouring shiba-face latte art, finished paw and heart cups in a
// row, 1024x1024 JPEG content in entry.png — to the output directory
// for judging. The foam portrait is the signature.
// Deterministic: same bytes out on every run.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
