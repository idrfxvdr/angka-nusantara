// Angka Nusantara — entrypoint (Node 22, standard library only).
//
// The site itself is the plain static tree in ./app (no build step, no network). This program is the
// hand-in: it copies ./app and ./screenshots beside this file into the output directory, then writes
// dossier.json there with the vendored make.fun library. The scorer rebuilds the dossier with its own
// copy of that library and compares the two byte for byte, so vendor/makefun-frontend.ts stays untouched.
//
// The grader always writes to /output. Outside it, MAKEFUN_OUTPUT_DIR names a stand-in directory:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { buildDossier } from './vendor/makefun-frontend.ts';

// This repository's root, resolved from this file's own URL so the program works from any cwd.
const repoRoot = fileURLToPath(new URL('.', import.meta.url));

// Where the hand-in lands: the platform's /output, or a local stand-in when set.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The same caps the scorer enforces. Keeping them here means an oversized entry fails in our own run
// (with the library's own message) instead of at grading time.
const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

// Copy one directory of the repository into the output, creating the destination first. Missing
// directories (screenshots/ is optional) are simply skipped.
function stageDirectory(name: string): void {
  const source = join(repoRoot, name);
  if (!existsSync(source)) return;
  const target = join(outputDir, name);
  mkdirSync(target, { recursive: true });
  cpSync(source, target, { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
stageDirectory('app');
stageDirectory('screenshots');

// Build the dossier from what now sits in the output directory and save it beside app/ and screenshots/.
const dossierText = buildDossier(outputDir, dossierCaps);
writeFileSync(join(outputDir, 'dossier.json'), dossierText);