# FaultManual — OEM-Verified Home System Diagnostic Encyclopedia

100% Static Astro Website built for **Cloudflare Pages** ($0/month, unlimited bandwidth, zero RAM limits, 100/100 Core Web Vitals) with built-in SEO, GEO (`/llms.txt`, `TechArticle`, `HowTo`, `FAQPage`, `BreadcrumbList` schemas), AdSense compliance, and a Git-backed `/admin` CMS.

## Quick Launch on GitHub + Cloudflare Pages (No Terminal Needed)
1. Create a new repository on GitHub (`ZmLone/faultmanual`).
2. Upload all extracted files from this `.zip` into the repository.
3. Log in to **Cloudflare Dashboard > Workers & Pages > Create > Pages > Connect to Git**.
4. Select `ZmLone/faultmanual` and use these exact build settings:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Click **Save and Deploy**. Your site goes live at `https://faultmanual.pages.dev` in ~40 seconds.

## Using Your `/admin` Control Panel
1. Visit `/admin/` on your live site.
2. Create a fine-grained GitHub Personal Access Token (with `Contents: Read and Write` permission for your `faultmanual` repo) and paste it into the `/admin` bar.
3. Add or edit fault manuals, switch your canonical domain when you buy `faultmanual.com`, or paste your Google AdSense `ca-pub-...` Publisher ID and click **Publish All Changes to GitHub**.
