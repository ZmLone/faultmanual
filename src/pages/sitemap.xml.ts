import site from '../data/site.json';
import taxonomy from '../data/taxonomy.json';
import guides from '../data/guides.json';

export async function GET() {
  const baseUrl = site.siteUrl.replace(/\/$/, '');
  const today = site.editorialStandards.lastAuditDate;

  const staticRoutes = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/brands/', priority: '0.9', changefreq: 'weekly' },
    { path: '/products/', priority: '0.85', changefreq: 'weekly' },
    { path: '/guides/', priority: '0.95', changefreq: 'daily' },
    { path: '/symptoms/', priority: '0.85', changefreq: 'weekly' },
    { path: '/tools/blink-decoder/', priority: '0.85', changefreq: 'monthly' },
    { path: '/about/', priority: '0.6', changefreq: 'monthly' },
    { path: '/editorial-policy/', priority: '0.6', changefreq: 'monthly' },
    { path: '/disclaimer/', priority: '0.5', changefreq: 'monthly' },
    { path: '/privacy-policy/', priority: '0.4', changefreq: 'yearly' },
    { path: '/terms/', priority: '0.4', changefreq: 'yearly' },
    { path: '/contact/', priority: '0.5', changefreq: 'monthly' }
  ];

  const brandUrls = taxonomy.brands.map((b) => `
  <url>
    <loc>${baseUrl}/brands/${b.slug}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>`).join('');

  const productUrls = taxonomy.brands.flatMap((b) =>
    b.products.map((p) => `
  <url>
    <loc>${baseUrl}/products/${p.slug}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`)
  ).join('');

  const guideUrls = guides.map((g) => `
  <url>
    <loc>${baseUrl}/guides/${g.slug}/</loc>
    <lastmod>${g.lastVerified}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>`).join('');

  const staticUrls = staticRoutes.map((r) => `
  <url>
    <loc>${baseUrl}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`).join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${staticUrls}${brandUrls}${productUrls}${guideUrls}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
}
