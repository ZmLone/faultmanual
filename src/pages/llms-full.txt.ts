import site from '../data/site.json';
import guides from '../data/guides.json';

export async function GET() {
  const baseUrl = site.siteUrl.replace(/\/$/, '');
  const blocks = guides.map((g) => {
    const parts = g.oemParts.map((p) => `  * ${p.partName} (${p.partNumber}): Part ${p.partCost}, Pro Installed ${p.proInstalledCost}`).join('\n');
    const checks = g.safeChecks.map((c, i) => `  ${i + 1}. ${c.step}: ${c.detail}`).join('\n');
    return `====================================================================
URL: ${baseUrl}/guides/${g.slug}/
BRAND: ${g.brand} (Sister brands: ${g.alsoAppliesTo.join(', ')})
PRODUCT SERIES: ${g.productName}
CODE: ${g.code} | SIGNAL: ${g.ledPattern} | CATEGORY: ${g.category}
OEM MANUAL CITED: ${g.manualCitation}
LAST VERIFIED: ${g.lastVerified}
SAFETY STATUS: ${g.safeToStay}
COST BENCHMARK: DIY Part ${g.diyPartCost} | Licensed Pro ${g.proRepairCost}

SUMMARY:
${g.summary}

SAFE HOMEOWNER CHECKS:
${checks}

VERIFIED OEM PARTS & PRICING:
${parts}
`;
  });

  const body = `# ${site.brandName} — Full Verified OEM Diagnostic Corpus\n\n${blocks.join('\n')}`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}
