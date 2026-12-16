import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(resolve(root,p), 'utf8');
const exists = p => existsSync(resolve(root,p));
const problems = [];
const html = read('index.html');
for (const m of html.matchAll(/<(?:script|link)\b[^>]*(?:src|href)="([^"#]+)"/g)) {
  if (!/^(https?:|\/\/)/.test(m[1]) && !exists(m[1])) problems.push(`Ressource absente : ${m[1]}`);
}
for (const path of ['assets/recipes.js','assets/export.js','assets/pantry.js','assets/app.js']) {
  if (!exists(path)) continue;
  try { new vm.Script(read(path), {filename:path}); } catch (e) { problems.push(e.message); }
}
const ctx = vm.createContext({window:{}});
vm.runInContext(read('assets/recipes.js'), ctx);
const recipes = ctx.window.RECIPES;
const ids = recipes.map(r => r.id);
if (recipes.length !== 80) problems.push(`80 recettes attendues, ${recipes.length} trouvées`);
if (new Set(ids).size !== ids.length) problems.push('Identifiants dupliqués');
const photos = exists('assets/app.js') ? read('assets/app.js').match(/const photos=new Set\((\[[^;]*?\])\);/) : null;
const referenced = photos ? new Set(JSON.parse(photos[1])) : new Set();
for (const r of recipes) {
  if (!exists(`assets/images/${r.id}.webp`)) problems.push(`Image absente : ${r.id}`);
  if (!referenced.has(r.id)) problems.push(`Image non référencée : ${r.id}`);
  if (!r.ingredients?.length || !r.steps?.length) problems.push(`Fiche incomplète : ${r.id}`);
}
const images = readdirSync(resolve(root,'assets/images')).filter(p=>p.endsWith('.webp'));
if (images.length !== 80) problems.push(`80 fichiers WebP attendus, ${images.length} trouvés`);
if (problems.length) { console.error(problems.join('\n')); process.exitCode=1; }
else console.log(`OK : ${recipes.length} recettes, ${images.length} images, ressources présentes et syntaxe JavaScript valide.`);
