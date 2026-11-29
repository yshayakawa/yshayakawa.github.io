// The Google Sites import has been retired: the Markdown files in this repository are now the source of truth.
// This script no longer fetches anything. It only does a one-off, idempotent cleanup of the publication lists:
// it removes the hand-written numbers (<span class="no">N</span>) and the {: .numlist} lines, because the numbers
// are generated in the browser (see _layouts/default.html). Safe to run again; safe to delete together with
// .github/workflows/import.yml.
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

let changed = 0;
for (const f of [...walk('jp'), ...walk('en')].filter((p) => p.endsWith('.md'))) {
  const src = fs.readFileSync(f, 'utf8');
  if (!/^page_class: pubs$/m.test(src)) continue;
  const out = src
    .replace(/<span class="no">\d+<\/span> ?/g, '')
    .replace(/^\{: \.numlist\}\n/gm, '');
  if (out !== src) { fs.writeFileSync(f, out); changed++; console.log('cleaned', f); }
}
console.log('files cleaned:', changed);
try { execSync('git add -A jp en', { stdio: 'inherit' }); } catch (e) { console.log('git add failed', e.message); }
