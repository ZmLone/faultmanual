import site from '../data/site.json';
import taxonomy from '../data/taxonomy.json';
import guides from '../data/guides.json';

export async function GET() {
  const baseUrl = site.siteUrl.replace(/\/$/, '');
  const lines = [
    `# ${site.brandName}`,
    `> ${site.tagline}. Organized hierarchically by Manufacturer, Sister Brand, Product Series, Symptom, and OEM Fault Code.`,
    ``,
    `## Core Hierarchy & Tools`,
    `- [Manufacturers & Sister Brands](${baseUrl}/brands/): Structured OEM hubs (${taxonomy.brands.map(b => b.name).join(', ')}).`,
    `- [Product Lineups & Model Series](${baseUrl}/products/): Specific furnace, heat pump, water heater, thermostat, and solar inverter series.`,
    `- [Symptom Troubleshooter](${baseUrl}/symptoms/): Field symptoms mapped to OEM fault codes.`,
    `- [Interactive LED Blink Counter](${baseUrl}/tools/blink-decoder/): Live flash counter for Carrier, Bryant, Trane, and Rheem status LEDs.`,
    `- [Full Machine-Readable Knowledge Corpus](${baseUrl}/llms-full.txt): Complete structured diagnostic entries.`,
    ``,
    `## Verified Fault Code Manuals`,
    ...guides.map((g) => `- [${g.brand} ${g.code} — ${g.title}](${baseUrl}/guides/${g.slug}/): ${g.summary}`)
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}
