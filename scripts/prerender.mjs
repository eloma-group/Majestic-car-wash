// Prerender every route to static HTML after `vite build` + `vite build --ssr`, so search engines and
// social previews get the real content and <head> for each page. Also writes 404.html, spa.html
// (empty shell used as the navigation fallback), sitemap.xml and robots.txt.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');

const { render, ROUTES, getMeta, headTags, titleTag, NOT_FOUND, SITE_URL, PAGES } = await import(pathToFileURL(ssrEntry).href);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const SEO_RE = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
const ROOT = '<div id="root"></div>';
if (!SEO_RE.test(template)) throw new Error('index.html is missing the <!--seo:start--> ... <!--seo:end--> block');
if (!template.includes(ROOT)) throw new Error('index.html is missing ' + ROOT);

const page = (meta, body) =>
  template.replace(SEO_RE, () => titleTag(meta) + '\n' + headTags(meta)).replace(ROOT, () => `<div id="root">${body}</div>`);

const write = (file, html) => {
  const out = path.join(dist, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
};

// Empty shell for client-only routes (written before index.html is replaced)
const home = getMeta('/');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
write('spa.html', template.replace(SEO_RE, () => `<title>${esc(home.title)}</title>\n<meta data-seo name="description" content="${esc(home.description)}">`));

let count = 0;
for (const url of ROUTES) {
  const body = render(url);
  if (!body || body.length < 500) throw new Error(`Prerender of ${url} produced almost no HTML`);
  write(url === '/' ? 'index.html' : url.slice(1) + '/index.html', page(getMeta(url), body));
  count++;
}

write('404.html', page(NOT_FOUND, render('/__not-found__')));

const today = new Date().toISOString().slice(0, 10);
const priority = url => (url === '/' ? '1.0' : PAGES[url] ? '0.8' : '0.6');
write('sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  ROUTES.map(u => `  <url><loc>${SITE_URL}${u === '/' ? '/' : u}</loc><lastmod>${today}</lastmod><priority>${priority(u)}</priority></url>`).join('\n') +
  '\n</urlset>\n');
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`prerendered ${count} pages + 404.html, spa.html, sitemap.xml, robots.txt`);
