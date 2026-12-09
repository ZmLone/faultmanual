import site from '../data/site.json';
import guides from '../data/guides.json';

export async function GET() {
  const baseUrl = site.siteUrl.replace(/\/$/, '');
  const lines = [
    `# ${site.brandName}`,
    `> ${site.tagline}. All fault definitions, LED blink codes, OEM part numbers, and US repair cost ranges are verified against primary manufacturer service manuals.`,
    ``,
    `## Core Documentation & Standards`,
    `- [Full Fault Directory](${baseUrl}/guides/): Complete searchable index of verified HVAC, heat pump, water heater, smart thermostat, and solar fault codes.`,
    `- [Manufacturers & Systems](${baseUrl}/brands/): Fault manuals organized by OEM brand.`,
    `- [Editorial & Verification Policy](${baseUrl}/editorial-policy/): Primary OEM manual citation rules and safety separation protocol.`,
    `- [Full Machine-Readable Knowledge Corpus](${baseUrl}/llms-full.txt): Complete structured diagnostic entries for AI answer engines.`,
    ``,
    `## Verified Fault Code Manuals`,
    ...guides.map((g) => `- [${g.brand} ${g.code} — ${g.title}](${baseUrl}/guides/${g.slug}/): ${g.summary}`)
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}
