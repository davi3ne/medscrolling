// Decodifica conteudo-emergencia/imagens-b64/*.jpg.b64 -> conteudo-emergencia/imagens/*.jpg
// Uso: node conteudo-emergencia/decode-imagens.mjs   (sem dependencias)
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const inDir = join(here, 'imagens-b64');
const outDir = join(here, 'imagens');
mkdirSync(outDir, { recursive: true });
let n = 0;
for (const name of readdirSync(inDir).sort()) {
  if (!name.endsWith('.jpg.b64')) continue;
  const b64 = readFileSync(join(inDir, name), 'utf8').replace(/\s+/g, '');
  writeFileSync(join(outDir, name.replace(/\.b64$/, '')), Buffer.from(b64, 'base64'));
  n++;
}
console.log(`OK: ${n} imagens decodificadas em ${outDir}`);
