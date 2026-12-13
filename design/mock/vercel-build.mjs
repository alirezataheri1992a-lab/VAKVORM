// Vercel build for the design mock (Root Directory: design/mock).
// Copies the site into dist/, wraps the homepage fragment in a full HTML document
// (index.html has no doctype or head because the claude.ai artifact adds those),
// and marks every page noindex: the mock holds demo content and must not be found by search engines.
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const OUT = 'dist';
const ROBOTS = '<meta name="robots" content="noindex, nofollow">';
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT);

for (const dir of ['css', 'js', 'img', 'vid']) cpSync(dir, `${OUT}/${dir}`, { recursive: true });

for (const f of readdirSync('.').filter(f => f.endsWith('.html') && !f.startsWith('_'))) {
  let html = readFileSync(f, 'utf8');
  if (f === 'index.html') {
    html = html.replace(/<meta name="claude:[^>]*>\s*/g, '');
    html = '<!doctype html>\n<html lang="nl">\n<head>\n<meta charset="utf-8">\n'
      + '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
      + ROBOTS + '\n' + html + '\n</html>\n';
  } else {
    html = html.replace('<head>', '<head>\n' + ROBOTS);
  }
  writeFileSync(`${OUT}/${f}`, html);
}

writeFileSync(`${OUT}/robots.txt`, 'User-agent: *\nDisallow: /\n');
console.log('mock built into dist/');
