# The Short Read

A fast Next.js blog with short valuable articles, clean interface, strong SEO AEO GEO, full metadata, schema, sitemap, robots, trust pages and security headers.

Repository: https://github.com/globalailearners-create/the-short-read-blog

## Before publishing

Replace these placeholders first:

1. Live domain https://the-short-read-blog.vercel.app is the default. Set NEXT_PUBLIC_SITE_URL only if a custom domain replaces it
2. Contact email placeholder on About, Contact, Privacy and Corrections pages
3. Editor name placeholder on About
4. Country placeholder in Terms
5. AdSense publisher ID in public/ads.txt after approval

Do not publish a publisher ID, email or editor name that is not real.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
npm start
```

Set the public site address before production build:

```bash
NEXT_PUBLIC_SITE_URL=https://the-short-read-blog.vercel.app npm run build
```

## Deploy

Deploy on Vercel, Netlify, Cloudflare Pages with Next.js support, or any Node host that can run Next.js.

After deployment:

1. Point the domain to the host.
2. Force HTTPS.
3. Set NEXT_PUBLIC_SITE_URL to the final https domain.
4. Rebuild and redeploy so canonical links, sitemap and schema use the real domain.
5. Test homepage, one article, one category page, search, mobile menu and footer links.
6. Check pictures load and no blank spaces remain.

## Google Search Console steps

1. Add the domain property in Google Search Console.
2. Verify ownership with the DNS record Google gives you.
3. Submit https://the-short-read-blog.vercel.app/sitemap.xml
4. Inspect the homepage and one article URL.
5. Request indexing for the homepage and best articles.
6. Check coverage, mobile usability and Core Web Vitals after data appears.
7. Add the same sitemap in Bing Webmaster Tools.

## AdSense steps

1. Publish enough original articles and essential pages first.
2. Apply through Google AdSense with the real domain, or through Blogger if using a Blogspot domain.
3. Add the real ads.txt line after approval.
4. Place ad code only in reserved ad spaces so layout does not shift.
5. Keep ads away from navigation and buttons so readers do not click by mistake.

## Security notes

Security headers are set in next.config.mjs, including Content Security Policy, X Content Type Options, Referrer Policy, Permissions Policy, X Frame Options and Strict Transport Security.

Keep the GitHub account and hosting account protected with strong passwords and two step verification. Never commit secrets, tokens, passwords or private keys. This project needs no secret keys to run.

## Content rules

1. No dash in visible words or sentences. Hyphens stay only in slugs and code.
2. Short valuable articles with direct answers, checklists, FAQ, sources and internal links.
3. Four relevant pictures per article with alt text, captions and credits.
4. No signup. No newsletter.
5. No fake statistics, fake reviews, fake search volumes or ranking guarantees.
6. Prices and product details must carry a checked date.

## SEO AEO GEO workflow docs

The digital marketer workflow for this blog lives in the docs folder:

1. [SEO AEO GEO Playbook](docs/seo-aeo-geo-playbook.md) with discovery, technical audit, keyword and prompt research, query fan out, intent classes, competitor gap method, hub and spoke clusters, writing rules, linking rules, schema rules, E E A T, digital PR with no bought links, AI citation tracking, scorecards, update cadence and the ninety day plan.
2. [Prompt Tracking](docs/prompt-tracking.csv) with the fixed 30 starter prompts. Run them monthly in ChatGPT, Gemini, Perplexity and Claude where access allows, and record mention, citation, cited URL, competitors and position.
3. [Content Brief Template](docs/content-brief-template.md). Copy it for every new article and fill every field before writing.

Placeholders to replace before publishing: contact email, editor name, country in Terms, and the AdSense publisher ID in public/ads.txt after approval. Do not publish until the real values are in place.
