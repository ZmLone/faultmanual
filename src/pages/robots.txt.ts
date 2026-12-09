import site from '../data/site.json';

export async function GET() {
  const baseUrl = site.siteUrl.replace(/\/$/, '');
  const content = site.allowIndexing
    ? `User-agent: *
Allow: /
Disallow: /admin/

Sitemap: ${baseUrl}/sitemap.xml
LLMs-Txt: ${baseUrl}/llms.txt`
    : `User-agent: *
Disallow: /`;

  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}
