// One Line Only: Your Cat's Honest Review of You
// Writes the cat's one-line review of its human to /output/entry.txt.
// Deterministic: the same 98 bytes on every run, no trailing newline.
// The line is exactly 98 characters: a star-rated review covering the warm
// laptop, the closed-door policy, and the 3am lockout — with the twist that
// the cat pays rent in shed fur and still gets locked out.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Warm laptop: five stars. Door policy: one. I pay rent in shed fur and still get locked out at 3am.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
