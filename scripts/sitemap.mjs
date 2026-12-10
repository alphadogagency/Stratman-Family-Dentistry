// Writes dist/sitemap.xml from the pages Astro actually built.
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = 'https://www.mydentisttucson.com';
const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const routes = [];
const walk = (dir, route) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, `${route}${name}/`);
    else if (name === 'index.html') routes.push(route);
  }
};
walk(dist, '/');
routes.sort();
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(r => `  <url><loc>${site}${r}</loc></url>`).join('\n')}\n</urlset>\n`;
writeFileSync(join(dist, 'sitemap.xml'), xml);
console.log(`sitemap.xml: ${routes.length} pages`);
