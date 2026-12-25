// Runs after `ng build` (npm's postbuild hook). GitHub Pages has no rewrites, so without real files every address
// except the home page answers "404", and shared links all show the home page's preview. This writes, per page:
//   <route>/index.html           the built index.html with the page's own title, description, address and picture
//   images/previews/<slug>.jpg   a 1200x630 preview picture from the project's cover
// and sitemap.xml with every page's address.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { build } from 'esbuild';
import sharp from 'sharp';

const OUTPUT = 'dist/portfolio/browser';
const PREVIEW_DIR = 'images/previews';
const PREVIEW = { width: 1200, height: 630 };
const JPEG_QUALITY = 82;
/** Technologies named in a project's description. */
const TECH_LIMIT = 5;

const PAGE_DESCRIPTIONS = {
  projects: 'Full-stack platforms, a Windows app and games by Hussain Al Aradi, with screenshots, code and live demos.',
  experience: 'Where Hussain Al Aradi has worked and studied: software engineering roles, education and certificates.',
  skills: 'The languages, frameworks, databases and tools Hussain Al Aradi works with.',
};

/** The site's own data, bundled from its TypeScript so nothing is written twice. */
async function loadSite() {
  const { outputFiles } = await build({
    stdin: {
      contents: `
        export { PROJECTS } from './src/app/constants/projects/projects.constants';
        export { PAGE_NAMES } from './src/app/constants/routes/page-titles.constants';
        export { ROUTE_PATHS } from './src/app/constants/routes/route-paths.constants';
        export { formatPageTitle } from './src/app/utilities/routes/page-title/format-page-title.utility';`,
      resolveDir: process.cwd(),
      loader: 'ts',
    },
    bundle: true,
    format: 'esm',
    write: false,
  });
  return import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].contents).toString('base64')}`);
}

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Replaces the one match of `pattern`; stops the build when index.html no longer has it. */
function replaceOnce(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`index.html has no match for ${pattern}`);
  return html.replace(pattern, (_, before, after) => `${before}${escapeHtml(value)}${after}`);
}

const metaPattern = (key) => new RegExp(`(<meta\\s+(?:name|property)="${key}"\\s+content=")[^"]*(")`);

function renderPage(template, page) {
  let html = replaceOnce(template, /(<title>)[^<]*(<\/title>)/, page.title);
  html = replaceOnce(html, /(<link\s+rel="canonical"\s+href=")[^"]*(")/, page.url);
  html = replaceOnce(html, metaPattern('description'), page.description);
  html = replaceOnce(html, metaPattern('og:title'), page.title);
  html = replaceOnce(html, metaPattern('og:description'), page.description);
  html = replaceOnce(html, metaPattern('og:url'), page.url);
  if (page.image) {
    html = replaceOnce(html, metaPattern('og:image'), page.image.url);
    html = replaceOnce(html, metaPattern('og:image:alt'), page.image.alt);
  }
  return html;
}

async function write(path, content) {
  const file = join(OUTPUT, path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, content);
}

/** JPEG, because some apps that show link previews don't accept WebP. Projects without screenshots keep the site's card. */
async function renderPreview(project, siteUrl) {
  const [cover] = project.screenshots;
  if (!cover) return undefined;
  const path = `${PREVIEW_DIR}/${project.slug}.jpg`;
  const jpeg = await sharp(join('public', cover.src))
    .resize({ ...PREVIEW, fit: 'cover', position: 'top' })
    .jpeg({ quality: JPEG_QUALITY, mozjpeg: true })
    .toBuffer();
  await write(path, jpeg);
  return { url: siteUrl + path, alt: `${project.name}: ${cover.caption}` };
}

const { PROJECTS, PAGE_NAMES, ROUTE_PATHS, formatPageTitle } = await loadSite();
const template = await readFile(join(OUTPUT, 'index.html'), 'utf8');
const siteUrl = template.match(/<link\s+rel="canonical"\s+href="([^"]+)"/)?.[1];
if (!siteUrl) throw new Error('index.html has no canonical address');

const pages = Object.entries(PAGE_DESCRIPTIONS).map(([key, description]) => ({
  route: ROUTE_PATHS[key],
  title: formatPageTitle(PAGE_NAMES[key]),
  description,
}));
for (const project of PROJECTS) {
  const tech = project.tech.slice(0, TECH_LIMIT).map(({ name }) => name);
  pages.push({
    route: `${ROUTE_PATHS.projects}/${project.slug}`,
    title: formatPageTitle(project.name),
    description: `${project.tagline}. Built with ${tech.join(', ')}.`,
    image: await renderPreview(project, siteUrl),
  });
}

for (const page of pages) {
  // GitHub Pages serves folders with a trailing slash, so that is the address to index.
  page.url = `${siteUrl}${page.route}/`;
  await write(`${page.route}/index.html`, renderPage(template, page));
}

const addresses = [siteUrl, ...pages.map(({ url }) => url)];
await write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${addresses.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`,
);
console.log(`wrote ${pages.length} pages and a sitemap of ${addresses.length} addresses`);
