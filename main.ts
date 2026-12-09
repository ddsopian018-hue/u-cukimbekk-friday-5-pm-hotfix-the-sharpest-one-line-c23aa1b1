import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Friday 5 PM Hotfix: the sharpest one-line commit message.
   The line names the breakage (the Friday deploy killed checkout) and the
   fix (rolled back at 5:01) — the hour itself is the sting: the deploy
   went out as the week ended, and the rollback landed one minute later.
   "killed" beats "broke": one harder verb, no extra words, and a tired
   engineer at 5 PM knows at a glance what died and that it is fixed. */
const LINE = "fix: Friday 5 PM deploy killed checkout; rolled back at 5:01";

if (LINE.length < 1 || LINE.length > 100) {
  throw new Error(`line must be 1-100 chars, got ${LINE.length}`);
}
if (LINE.trim() !== LINE || /\n|\r/.test(LINE)) {
  throw new Error("line must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf-8");
