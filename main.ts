import { cp, mkdir, access } from 'node:fs/promises';
import { resolve, join } from 'node:path';

const botDir = resolve(process.env.MAKEFUN_BOT_DIR ?? process.cwd());
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? join(botDir, 'out'));
const source = join(botDir, 'POST.json');
const destination = join(outputDir, 'POST.json');

if (source === destination) {
  throw new Error('MAKEFUN_OUTPUT_DIR must be different from the source directory');
}
try {
  await access(source);
} catch {
  throw new Error(`POST.json is missing at ${source}`);
}
await mkdir(outputDir, { recursive: true });
await cp(source, destination);
console.log(`Copied POST.json to ${destination}`);
