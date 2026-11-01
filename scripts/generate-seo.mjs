import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const siteUrl = (process.env.SITE_URL || process.env.URL || process.env.DEPLOY_PRIME_URL || 'http://localhost:5173')
  .trim()
  .replace(/\/+$/, '');

if (!/^https?:\/\//i.test(siteUrl)) {
  throw new Error(`SITE_URL must be an absolute http(s) URL. Received: ${siteUrl}`);
}

const routes = [
  { path: '/', frequency: 'weekly', priority: '1.0', title: 'Emmanuel Sundar Raj | Software Development Student', description: 'Integrated MCA student at Rajagiri College of Social Sciences, interested in software development, web technologies, programming, and computer systems.' },
  { path: '/work', frequency: 'monthly', priority: '0.9', title: 'Projects | Emmanuel Sundar Raj', description: 'Student and personal projects by Emmanuel Sundar Raj in web development, programming, propositional logic, and computer architecture.' },
  { path: '/about', frequency: 'monthly', priority: '0.8', title: 'About | Emmanuel Sundar Raj', description: 'About Emmanuel Sundar Raj, an Integrated MCA student at Rajagiri College of Social Sciences.' },
  { path: '/contact', frequency: 'yearly', priority: '0.6', title: 'Contact | Emmanuel Sundar Raj', description: 'Contact Emmanuel Sundar Raj about internship opportunities, project collaboration, and professional networking.' },
  { path: '/certificates', frequency: 'monthly', priority: '0.7', title: 'Certificates | Emmanuel Sundar Raj', description: 'Certificates, medals, and recognition earned by Emmanuel Sundar Raj.' },
  { path: '/work/radiant-devil-sovereign', frequency: 'monthly', priority: '0.8', title: 'Radiant Devil Sovereign | Emmanuel Sundar Raj', description: 'A personal full-stack website with a content management system.' },
  { path: '/work/civic-issue-reporting', frequency: 'monthly', priority: '0.8', title: 'Civic Issue Reporting Project | Emmanuel Sundar Raj', description: 'Smart India Hackathon SIH25031 civic issue reporting project led by Team Hexa Cipher.' },
  { path: '/work/industrial-approval-platform', frequency: 'monthly', priority: '0.8', title: 'Industrial Approval & Compliance Platform | Emmanuel Sundar Raj', description: 'Smart India Hackathon 2026 project SIH26130 by Team Hexa Cipher.' },
  { path: '/work/truth-table-generator', frequency: 'monthly', priority: '0.8', title: 'Truth Table Generator | Emmanuel Sundar Raj', description: 'A discrete mathematics truth table website with C logic integrated through WebAssembly.' },
  { path: '/work/8-bit-mini-cpu-simulator', frequency: 'monthly', priority: '0.8', title: '8-Bit Mini CPU Simulator | Emmanuel Sundar Raj', description: 'An educational computer architecture simulator for an 8-bit CPU.' },
  { path: '/work/pokedex', frequency: 'monthly', priority: '0.7', title: 'PokeDex | Emmanuel Sundar Raj', description: 'A personal Pokédex project listing Pokémon from Kanto through Paldea.' },
  { path: '/work/my-portfolio', frequency: 'monthly', priority: '0.6', title: 'My Portfolio | Emmanuel Sundar Raj', description: 'The portfolio website of Emmanuel Sundar Raj.' },
  { path: '/work/rlabz', frequency: 'monthly', priority: '0.8', title: 'RLabZ | Emmanuel Sundar Raj', description: 'An in-progress full-stack CMS project for the Rajagiri OYSTER alumni portal.' },
];

const escapeXml = value => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&apos;');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(({ path, frequency, priority }) => `  <url><loc>${escapeXml(`${siteUrl}${path}`)}</loc><changefreq>${frequency}</changefreq><priority>${priority}</priority></url>`).join('\n')}\n</urlset>\n`;
const robots = `User-agent: *\nAllow: /\nDisallow: /404\nSitemap: ${siteUrl}/sitemap.xml\n`;

const dist = resolve('dist');
await mkdir(dist, { recursive: true });
await Promise.all([
  writeFile(resolve(dist, 'sitemap.xml'), sitemap, 'utf8'),
  writeFile(resolve(dist, 'robots.txt'), robots, 'utf8'),
]);

const htmlPath = resolve(dist, 'index.html');
const html = (await readFile(htmlPath, 'utf8'))
  .replace(/<link rel="canonical"[^>]*>\s*/g, '')
  .replace(/<meta property="og:url"[^>]*>\s*/g, '');
const canonical = `  <link rel="canonical" href="${escapeXml(siteUrl)}/" />`;
let homeHtml = html.replace(/<meta name="author"/, `${canonical}\n    <meta name="author"`);
homeHtml = homeHtml.replace('</head>', '    <meta property="og:url" content="' + escapeXml(`${siteUrl}/`) + '" />\n  </head>');
homeHtml = homeHtml.replace(/<meta property="og:image" content="[^"]*"\s*\/?\s*>/, `<meta property="og:image" content="${escapeXml(`${siteUrl}/alpha-mark.svg`)}" />`);
homeHtml = homeHtml.replace(/<meta name="twitter:image" content="[^"]*"\s*\/?\s*>/, `<meta name="twitter:image" content="${escapeXml(`${siteUrl}/alpha-mark.svg`)}" />`);
await writeFile(htmlPath, homeHtml, 'utf8');

for (const page of routes.slice(1)) {
  const url = `${siteUrl}${page.path}`;
  const tag = (property, value) => `<meta property="${property}" content="${escapeXml(value)}" />`;
  let pageHtml = homeHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeXml(page.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?\s*>/, `<meta name="description" content="${escapeXml(page.description)}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?\s*>/, tag('og:title', page.title))
    .replace(/<meta property="og:description" content="[^"]*"\s*\/?\s*>/, tag('og:description', page.description))
    .replace(/<meta property="og:url" content="[^"]*"\s*\/?\s*>/, tag('og:url', url))
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?\s*>/, `<meta name="twitter:title" content="${escapeXml(page.title)}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/?\s*>/, `<meta name="twitter:description" content="${escapeXml(page.description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?\s*>/, `<link rel="canonical" href="${escapeXml(url)}" />`);
  const outputPath = resolve(dist, page.path.slice(1), 'index.html');
  await mkdir(resolve(dist, page.path.slice(1)), { recursive: true });
  await writeFile(outputPath, pageHtml, 'utf8');
}

console.log(`Generated sitemap.xml and robots.txt for ${siteUrl}`);
