// Canonicalize public links to the French home page without touching admin URLs.
const fs = require('node:fs');
const path = require('node:path');
const dir = 't-rental-v40';
let count = 0;
for (const name of fs.readdirSync(dir).filter(name => name.endsWith('.html'))) {
  const file = path.join(dir, name);
  const old = fs.readFileSync(file, 'utf8');
  const next = old.replace(/(\bhref\s*=\s*)(["'])(?:(https:\/\/www\.location-tentes-snj\.com\/)|(?:\.\/|\/)?)index\.html(?=[?#"'])/gi,
    (_match, prefix, quote, origin) => {
      count++;
      return prefix + quote + (origin || '/');
    });
  if (next !== old) fs.writeFileSync(file, next);
}
// Newly generated reservation sharing links must also use the canonical URL.
const app = path.join(dir, 'app.js');
const source = fs.readFileSync(app, 'utf8');
const next = source.replace("?'tenten-huren.html':'index.html',location.href)", "?'tenten-huren.html':'/',location.href)");
if (next === source) throw new Error('French sharing URL not found');
fs.writeFileSync(app, next);
const home = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
if (!home.includes('<link rel="canonical" href="https://www.location-tentes-snj.com/">')) {
  throw new Error('Homepage canonical URL is missing');
}
console.log('Normalized ' + count + ' public homepage links and reservation sharing URL');
