const fs = require('fs');
const path = require('path');

const SLUGS = [
  'corporate-gifts',
  'promotional-products',
  'customized-merchandise',
  'office-supplies',
  'stationery',
  'school-supplies',
  'uniforms',
  'printing-solutions',
  'it-equipment',
  'corporate-gift-sets'
];

let failures = 0;
const titles = new Set();
const descriptions = new Set();

function assert(cond, msg) {
  if (!cond) {
    console.error('FAIL:', msg);
    failures++;
  }
}

console.log('=== SEO PHASE 2 VERIFICATION ===');

// 1. Shared CSS & JS checks
assert(fs.existsSync('assets/css/jamco-pages.css'), 'assets/css/jamco-pages.css exists');
assert(fs.existsSync('assets/js/jamco-enquiry.js'), 'assets/js/jamco-enquiry.js exists');
new Function(fs.readFileSync('assets/js/jamco-enquiry.js', 'utf8'));
console.log('PASS: Shared CSS and JS syntax valid');

// 2. Sitemap & robots checks
const robots = fs.readFileSync('robots.txt', 'utf8');
assert(robots.includes('Sitemap: https://jamco.pk/sitemap.xml'), 'robots.txt declares sitemap');

const sitemap = fs.readFileSync('sitemap.xml', 'utf8');
assert(sitemap.includes('<loc>https://jamco.pk/</loc>'), 'sitemap includes homepage');
SLUGS.forEach(s => {
  assert(sitemap.includes(`<loc>https://jamco.pk/${s}/</loc>`), `sitemap includes /${s}/`);
});
console.log('PASS: robots.txt and sitemap.xml contain all 11 URLs');

// 3. Per-page SEO, Schema, Asset, Link & Form checks
const requiredFields = ['full_name', 'company_name', 'email', 'phone', 'service', 'quantity', 'city', 'notes', 'company_website'];

SLUGS.forEach(slug => {
  const filePath = path.join(slug, 'index.html');
  assert(fs.existsSync(filePath), `${filePath} exists`);
  const html = fs.readFileSync(filePath, 'utf8');

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  assert(titleMatch, `${slug}: has <title>`);
  if (titleMatch) {
    const t = titleMatch[1].trim();
    assert(!titles.has(t), `${slug}: unique title`);
    titles.add(t);
    assert(t.length >= 35 && t.length <= 65, `${slug}: title length (${t.length}) within 35-65`);
  }

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  assert(descMatch, `${slug}: has meta description`);
  if (descMatch) {
    const d = descMatch[1].trim();
    assert(!descriptions.has(d), `${slug}: unique description`);
    descriptions.add(d);
    assert(d.length >= 120 && d.length <= 165, `${slug}: description length (${d.length}) within 120-165`);
  }

  const h1s = [...html.matchAll(/<h1[^>]*>[\s\S]*?<\/h1>/gi)];
  assert(h1s.length === 1, `${slug}: exactly 1 H1 (found ${h1s.length})`);

  const expectedCanonical = `https://jamco.pk/${slug}/`;
  assert(html.includes(`<link rel="canonical" href="${expectedCanonical}" />`), `${slug}: canonical matches ${expectedCanonical}`);

  // JSON-LD validation
  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert(ldMatch, `${slug}: JSON-LD present`);
  if (ldMatch) {
    const parsed = JSON.parse(ldMatch[1]);
    const types = parsed['@graph'].map(n => n['@type']);
    assert(types.includes('BreadcrumbList'), `${slug}: BreadcrumbList schema`);
    assert(types.includes('Service'), `${slug}: Service schema`);
    assert(types.includes('FAQPage'), `${slug}: FAQPage schema`);
  }

  // Local image & asset paths
  const localPaths = [...html.matchAll(/(?:src|href)="(\/[^"#?]+)"/g)].map(m => m[1]);
  localPaths.forEach(p => {
    const rel = p.slice(1);
    const target = rel === '' ? 'index.html' : (rel.endsWith('/') ? path.join(rel, 'index.html') : rel);
    assert(fs.existsSync(target), `${slug}: local target exists for ${p} -> ${target}`);
  });

  // Enquiry fields
  requiredFields.forEach(f => {
    assert(html.includes(`name="${f}"`), `${slug}: form field ${f} present`);
  });
});

// 4. Homepage internal links to all 10 pages
const homeHtml = fs.readFileSync('index.html', 'utf8');
SLUGS.forEach(slug => {
  assert(homeHtml.includes(`href="/${slug}/"`), `index.html links to /${slug}/`);
});

if (failures > 0) {
  console.error(`\nTOTAL FAILURES: ${failures}`);
  process.exit(1);
}
console.log(`\nALL 10 SEO PAGES + INTERNAL LINKS + SITEMAP PASSED (0 failures).`);
