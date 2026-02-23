import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const skip = new Set(['node_modules', '.git', 'package-lock.json']);
const exts = ['.js', '.md', '.json', '.yml', '.yaml', '.env.example'];
const files = [];

const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    if (skip.has(name)) continue;
    const full = join(dir, name);
    const stat = statSync(full);
    if (stat.isDirectory()) walk(full);
    else if (exts.some((e) => full.endsWith(e))) files.push(full);
  }
};

walk(process.cwd());
const bad = files
  .map((f) => ({ f, n: readFileSync(f, 'utf8').split('\n').length }))
  .filter((x) => x.n > 50);

if (bad.length) {
  bad.forEach((x) => console.error(`${x.n}\t${x.f}`));
  process.exit(1);
}
console.log(`OK: ${files.length} files <= 50 lines`);
