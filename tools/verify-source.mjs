import fs from 'node:fs';
import path from 'node:path';
const routes = ['home','product','how-it-works','use-cases','pricing','about','download','support','privacy-terms','privacy','terms'];
let good = true;
for (const p of routes) {
  const file = `src/app/pages/${p}/${p}.component.html`;
  const ts = `src/app/pages/${p}/${p}.component.ts`;
  if (!fs.existsSync(file) || !fs.existsSync(ts)) { console.error('MISSING:',p); good = false; continue; }
  const text = fs.readFileSync(file, 'utf8');
  if (!text.includes('<main') || !text.includes('</main>')) { console.error('INVALID MAIN:',p); good=false; }
  if (text.includes('.html"') || text.includes(".html'")) { console.error('LEGACY LINK:',p); good=false; }
  console.log('OK:', p);
}
for (const asset of ['public/assets/hero-phones.webp','public/assets/product-phones.webp','src/styles.css','src/app/app.routes.ts','angular.json']) {
  if (!fs.existsSync(asset)) { console.error('MISSING:',asset); good=false; }
}
if (!good) process.exitCode = 1;

// Guard against Angular CSS resource resolution issues with public assets.
const css = fs.readFileSync('src/styles.css', 'utf8');
if (/url\(\s*['"]?assets\//.test(css)) {
  console.error('INVALID CSS ASSET URL: use /assets/... for public/ assets');
  good = false;
}
const publicImage = 'public/assets/hero-phones.webp';
if (!fs.existsSync(publicImage)) {
  console.error('MISSING HERO IMAGE:', publicImage);
  good = false;
}
for (const p of routes) {
  const ts = fs.readFileSync(`src/app/pages/${p}/${p}.component.ts`, 'utf8');
  const html = fs.readFileSync(`src/app/pages/${p}/${p}.component.html`, 'utf8');
  for (const [imp, usage] of [['RouterLink','routerLink'],['RevealDirective','waveReveal'],['FaqToggleDirective','waveFaqToggle']]) {
    if (ts.includes(`imports: [`) && ts.includes(imp) && !html.includes(usage)) {
      console.error('UNUSED STANDALONE IMPORT:', p, imp);
      good = false;
    }
  }
}
if (!good) process.exitCode = 1;

// Verify the new active console assets and route host.
for (const asset of ['index.html','console.js','console.css','wave_icon.png','wave_wordmark.png','headphones.png','translate.png','sessions.png','music.png']) {
  if (!fs.existsSync(`public/assets/wave-console/${asset}`)) {console.error('MISSING CONSOLE ASSET:',asset); process.exitCode=1;}
}
const host=fs.readFileSync('src/app/admin/admin-console.component.ts','utf8');
if(!host.includes('/assets/wave-console/index.html')){console.error('Missing active console route');process.exitCode=1;}
console.log('OK: WAVE console assets and route host');
