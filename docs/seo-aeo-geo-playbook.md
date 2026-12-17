# SEO AEO GEO Playbook for The Short Read

This is the working method digital marketers and agencies use, merged into one
repeatable system for this blog. SEO earns the ranking. AEO earns the direct
answer slot. GEO earns the citation inside AI answers. One page must serve all
three, because citations follow rankings and answer engines quote pages that
already answer one exact question clearly.

Honest limits first. No step here guarantees first page ranking, AI citation,
traffic or income. A new domain needs time, topical depth, relevant mentions
and frequent updates. Anyone promising a guaranteed result is selling a trick.
Avoid bought links, scaled thin AI articles, keyword stuffing, fake reviews,
fake authors and copied competitor content. Those are the fastest routes to
the last page and to spam actions.

## 1. Discovery

Do this before writing anything new.

1. Write the business goal in one line. For this blog: short valuable answers
   that readers bookmark and return to, monetised later with ads.
2. Name the reader for each category. Money reader checks prices and wants a
   calm decision. AI reader wants the right tool for one job. Gaming reader
   wants confirmed facts, not rumours. Health reader wants safe next steps.
   Home reader wants a tidy result on a small budget. Food reader wants a
   recipe that works tonight.
3. List what the site can prove. Checked prices with dates, side by side tool
   comparisons, confirmed game facts, named sources, checklists tested in
   plain language. Proof is the GEO advantage.
4. Record constraints. No signup, no newsletter, short articles, four
   pictures per article, no dash in visible copy, no invented statistics,
   no invented editor name or contact email.
5. Set the baseline. Pages indexed, impressions, clicks, average position,
   AI mentions. Record zero honestly at launch.

## 2. Technical audit

Run monthly, and after every big change. Fix in this order.

1. Indexing. Sitemap submitted in Google Search Console and Bing Webmaster
   Tools. No accidental noindex. Canonical on every page points to itself.
   Robots allows search and AI crawlers, blocks only private paths.
2. Rendering. Article HTML must exist in the first response. This site uses
   static generation, so crawlers and AI bots get full text with no waiting.
3. Speed. Largest contentful paint under 2.5 seconds on mobile, layout shift
   near zero, hero image priority, other images lazy, fixed image sizes,
   reserved ad space so ads never move the page.
4. Mobile. No horizontal scroll, tap targets large, navbar usable, text
   readable without zoom.
5. Links. No broken internal links, no orphan articles, every article linked
   from its category hub and from at least two related articles.
6. Metadata. Unique title under 60 characters, unique meta description,
   Open Graph, Twitter card, canonical, robots rules, favicon, manifest.
7. Schema. BlogPosting, FAQPage, BreadcrumbList on articles. Organization
   and WebSite in the layout. Schema must match visible content exactly.
8. Security. HTTPS forced, security headers in next.config.mjs, no secrets
   in the repo, two step verification on GitHub and hosting, dependencies
   updated monthly.
9. AI access. llms.txt at the root, robots rules that allow GPTBot,
   OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Claude-Web,
   Google-Extended, Applebot-Extended and CCBot.

## 3. Keyword and prompt research

Marketers research two things now: the search query and the AI prompt. They
are cousins, not twins. A query is short. A prompt is a full question with
context, limits and a desired format.

### Query research steps

1. Start from real demand. Google autocomplete, People Also Ask, related
   searches, Google Trends, Search Console queries once data exists.
2. Prefer narrow long tail phrases a new domain can win. Constraint phrases
   work well: under 30 minutes, under 10 dollars, for students, small
   kitchen, low income, without protein powder.
3. Check intent on the live results page. If page one is all giant brands
   and videos, pick a narrower angle. If page one has weak, old or thin
   pages, that is the opening.
4. Record primary keyword, secondary keywords, intent class and the exact
   question the page answers. Never invent search volume. If volume is not
   measured, write not measured.

### Prompt research steps

1. Use the fixed 30 question prompt set below. Same prompts, same order,
   every month, so results can be compared over time.
2. Ask each prompt in ChatGPT, Gemini, Perplexity and Claude where access
   allows. Record mention, citation, cited URL, competitors named and
   position in docs/prompt-tracking.csv.
3. Note which sources the assistants cite. Those domains show what proof,
   format and freshness the assistants trust in that category.
4. Turn repeated follow up questions into article sections and FAQ items.

### Fixed 30 question prompt set

Money
1. What is the gold rate today and why is it moving?
2. What is the silver price today and should a beginner buy silver?
3. How can I save money on groceries without eating worse?
4. What are the best side hustles for students with a laptop?
5. How do I save money on a low income each month?

AI and Tech
6. ChatGPT vs Gemini vs Claude, which one should I pick?
7. What is the best AI for writing that sounds human?
8. What is the best AI for coding without breaking my app?
9. What are the best free AI tools for students?
10. Which AI tools help make YouTube Shorts faster?

Gaming
11. What is the GTA 6 price and what does each edition include?
12. Is GTA 6 coming to PC and what is confirmed?
13. What are the best Roblox games to play right now?
14. How do I improve FPS on a low end laptop for gaming?
15. What are the best free PC games for a weak computer?

Health
16. What are flu symptoms in 2026 and when should I get care?
17. How can I sleep better starting tonight?
18. What foods help gut health on a small budget?
19. What are the benefits of walking every day?
20. How do I reduce screen time before bed?

Home and Life
21. What are small home storage ideas that stay tidy?
22. How do I organise a small kitchen on a budget?
23. How can I make a small bedroom look bigger?
24. What are cheap home improvements that actually help?
25. How do I declutter a small home in one weekend?

Food and Style
26. What viral food recipes at home are worth making?
27. What are cheap weeknight dinner ideas under 30 minutes?
28. What high protein meals can I make without protein powder?
29. How do I make Japanese cheesecake at home?
30. What easy air fryer recipes work for beginners?

## 4. Query fan out method

AI answers rarely search once. They fan one prompt out into many sub queries,
then cite pages that answer the sub questions. Marketers copy this in
reverse.

1. Take one prompt. Example: best AI for coding without breaking my app.
2. List the sub queries an assistant would run. Best AI coding tool price,
   best AI for debugging, best AI for beginners, AI coding tool limits,
   how to test AI code safely.
3. Give each sub query its own question heading with a direct two or three
   sentence answer first, then detail.
4. Add one comparison table when the prompt compares options. Tables are
   quoted often because they are easy to lift accurately.
5. Cover price, who it is for, pros, cons and limits on the same page.
   A full decision page beats five thin pages.
6. End with FAQ built from the follow up questions, and sources with dates.

## 5. Intent classes

Classify every target before writing. Intent decides format.

1. Informational. What, why, how. Format: direct answer, steps, checklist.
2. Price checking. Rate today, price, cost. Format: number first, checked
   date, what moves it, calm decision checklist, update often.
3. Comparison. Vs, best, which to pick. Format: verdict by job, table,
   pros and cons, who should skip each option.
4. Transactional. Buy, download, sign up. This blog mostly avoids it.
   Where present, be honest about cost and free limits.
5. Navigational. Brand or site name. Format: clear homepage and About page
   so assistants describe the site correctly.
6. Local or personal constraint. Near me, for students, small budget.
   Format: constraint in title, answer and checklist.

Wrong intent is a last page cause. A price searcher who lands on an essay,
or a beginner who lands on expert jargon, leaves at once.

## 6. Competitor gap method

1. Pick three competitors per category from live results and AI citations.
2. List their ranking and cited pages. Note topics they cover that we do
   not, and questions their pages answer badly.
3. Score each gap: real demand, weak current answers, proof we can add,
   fit with a hub. Publish the highest score first.
4. Never copy their text, structure or images. Win with fresher dates,
   clearer answers, original checklists, better tables and honest limits.
5. Recheck quarterly. Competitors update, and yesterday gap becomes today
   crowded topic.

## 7. Hub and spoke topical clusters

Topical authority comes from depth in one area, not random posts. Each
category is a hub. Articles are spokes. Every spoke links to its hub and to
sibling spokes. The hub links down to every spoke.

Money hub. Spokes: gold rate today, silver price today, save money on
groceries. Next spokes: side hustles for students, save money on low income,
best budgeting apps compared by job.
AI and Tech hub. Spokes: ChatGPT vs Gemini vs Claude, best AI for writing,
best AI for coding. Next spokes: best free AI tools for students, AI tools
for YouTube Shorts, best AI image generator free limits.
Gaming hub. Spokes: GTA 6 price, GTA 6 PC release. Next spokes: best Roblox
games, improve FPS on low end laptop, best free PC games weak computer.
Health hub. Spokes: flu symptoms 2026, how to sleep better. Next spokes:
gut health foods budget, benefits of daily walking, reduce screen time.
Home and Life hub. Spokes: small home storage ideas. Next spokes: small
kitchen organisation, small bedroom look bigger, declutter in one weekend.
Food and Style hub. Spokes: viral food recipes at home. Next spokes: cheap
weeknight dinners under 30 minutes, high protein meals, Japanese cheesecake,
air fryer recipes for beginners.

Rule from agency practice: deepen two hubs first if time is short. AI and
Tech plus Gaming have the clearest demand here. Money price pages bring
return visits. Health needs the strongest sources and care.

## 8. Content brief template

Every article starts from docs/content-brief-template.md. No brief, no
article. The brief fixes keyword, prompt, intent, fan out sub queries,
competitor gap, proof, table, checklist, FAQ, sources, images and internal
links before writing starts.

## 9. Answer first writing rules

1. Title under 60 characters with the primary keyword near the front.
2. Direct answer in the first screen, 40 to 60 words, opening with the
   search phrase, self contained enough to quote alone.
3. Question headings. Answer each in two or three sentences, then detail.
4. One idea per paragraph. Short sentences. Plain words a tired reader can
   follow at midnight.
5. Numbers with dates. Prices, limits and product facts carry a checked
   date and a named source.
6. One table where comparison or price detail helps the decision.
7. One save worthy checklist. This is the bookmark reason.
8. FAQ from real follow up questions. Visible FAQ and FAQ schema identical.
9. Sources checked section. Named sources, no invented citations.
10. One open question and one specific next read. Series parts labelled.
11. Four relevant pictures, keyword alt text, captions, credits, fixed
    sizes, lazy loading except the hero.
12. No dash in visible copy. No fake statistics. No ranking promises.
13. Human voice. Read aloud. Cut filler, cut throat clearing, cut any
    sentence that could belong to any site on the internet.

## 10. Internal linking rules

1. Every article links to its category hub in the breadcrumb and kicker.
2. Every article links to three related spokes with descriptive anchor text.
3. Every article names one next read, ideally the next series part.
4. Hub pages link to every spoke. Homepage links to featured, Start here
   and Weekly picks so key spokes are one click from home.
5. Anchor text describes the destination. Never click here.
6. No orphan pages. Check monthly that every article has at least three
   internal links pointing to it.
7. Fix broken links the same week they appear. Broken links signal neglect
   to readers, search engines and AI crawlers alike.

## 11. Schema rules

1. BlogPosting on articles with headline, description, image, dates, author,
   publisher, section and keywords matching the visible page.
2. FAQPage only when the FAQ is visible on the page, word for word.
3. BreadcrumbList matching the visible breadcrumb trail.
4. Organization and WebSite in the layout with real name, URL and
   description. Add sameAs profile links only when profiles are real.
5. Person schema for the editor only after a real editor name exists.
   Never invent an author to look trustworthy.
6. No fake ratings, reviews, prices or availability in schema. Ever.
7. Validate with Google Rich Results Test and Schema Markup Validator
   after template changes.

## 12. E E A T

Experience, Expertise, Authoritativeness, Trust. Marketers build it with
proof, not claims.

1. Real editor name and photo on About once provided. Until then the
   placeholder stays clearly marked and publishing waits.
2. Editorial policy, corrections policy, privacy, terms, cookie policy,
   disclaimer and contact pages live and footer linked.
3. Author and updated date on every article. What changed note on updates.
4. Named sources with checked dates. Primary sources first: official docs,
   regulators, exchanges, health authorities, game publishers.
5. Health and money pages carry careful wording and a disclaimer. No
   personal medical or financial advice. Safe next steps only.
6. Corrections fixed openly and quickly. Trust compounds.
7. Consistent brand entity: same name, description and categories on site,
   llms.txt, schema and any real social profiles.

## 13. Digital PR and mentions plan

Mentions and relevant links help ranking and citation. Bought links harm.
Earn attention with useful assets.

1. Publish link worthy assets: checked price trackers, comparison tables,
   printable style checklists, small original tests with dates and method.
2. Share each asset where its readers already are: relevant communities,
   forums and social platforms, following each community rules. Help first,
   link only where allowed and genuinely useful.
3. Answer questions in public with the direct answer and a link only when
   the rules allow. Never spam. Never use fake accounts or fake reviews.
4. Pitch small sites and newsletters in the same niche with a specific
   useful page, not a generic guest post request.
5. Turn articles into short social posts and videos that point back to the
   full answer. Original media earns mentions text alone does not.
6. Track mentions monthly. Thank people who cite the site. Fix wrong
   descriptions of the site politely where possible.
7. Never buy links, join link schemes, or trade links at scale.

## 14. AI citation tracking method

1. Once a month, run the fixed 30 prompts in each available assistant.
   Use a fresh chat each time so earlier answers do not steer results.
2. Record every run in docs/prompt-tracking.csv: date, assistant, prompt,
   mentioned, cited, cited url, competitors, position, notes.
3. Score three numbers: mention rate, citation rate, and share of voice
   against named competitors.
4. When a competitor is cited instead, open the cited page. Note what it
   proves better: fresher date, table, original test, clearer answer.
   Close that gap in our page, then retest next month.
5. When our page is cited, protect it. Keep it updated, keep the URL
   stable, never delete a cited page without a redirect.
6. Expect slow movement. Citation follows ranking, freshness and mentions.

## 15. Measurement scorecards

Weekly scorecard, five minutes.
1. Pages published and updated.
2. Search Console impressions, clicks, average position, top rising query.
3. Any broken links, indexing errors or speed warnings.
4. One fix shipped from the data.

Monthly scorecard, one hour.
1. Indexed pages versus published pages.
2. Top 10 pages by clicks, top 10 by impressions with weak click rate.
   Rewrite those titles and meta descriptions first.
3. Prompt tracking results: mention rate, citation rate, competitors cited.
4. Mentions and new referring domains earned, never bought.
5. Category depth: spokes per hub, orphan count, stale pages by category.
6. Next month priorities picked from gaps, not guesses.

Quarterly scorecard.
1. Hub depth and competitor gap refresh.
2. Content pruning: merge or improve thin pages, redirect removed URLs.
3. Technical audit full pass, dependency and security review.
4. Ninety day plan reset with honest results.

## 16. Update cadence by category

Money price pages: check weekly, update the checked date every time the
number changes. Stale prices destroy trust fastest.
AI tool pages: check monthly. Tools, prices and free limits change often.
Retest claims before repeating them.
Gaming pages: check on news, monthly otherwise. Separate confirmed facts
from rumours every update.
Health pages: review quarterly against current guidance from health
authorities. Correct fast if guidance changes.
Home pages: review every six months. Seasonal refresh before holidays.
Food pages: review seasonally. Retest timings and measurements when readers
report problems.

Every update: change the updated date, add a what changed note, refresh
sources, keep the URL, request reindexing for major changes.

## 17. Ninety day plan week by week

Week 1. Replace placeholders, deploy on real domain, force HTTPS, submit
sitemap to Search Console and Bing, validate schema, run first prompt
tracking baseline.
Week 2. Technical audit pass. Fix indexing, speed, links and metadata gaps.
Publish side hustles for students spoke.
Week 3. Publish best free AI tools for students. Share comparison table in
relevant communities within their rules.
Week 4. Publish best Roblox games. First monthly scorecard and prompt
retest.
Week 5. Publish cheap weeknight dinners under 30 minutes. Update money
price pages.
Week 6. Publish small kitchen organisation. Internal linking pass across
all hubs, orphan check.
Week 7. Publish improve FPS on low end laptop. Digital PR: pitch two small
niche sites with the strongest asset page.
Week 8. Publish high protein meals without protein powder. Monthly
scorecard, title rewrites for high impression weak click pages.
Week 9. Publish AI tools for YouTube Shorts. Update AI comparison pages with
fresh checked dates.
Week 10. Publish gut health foods on a budget with strong sources.
Competitor gap refresh for AI and Gaming hubs.
Week 11. Publish small bedroom look bigger. Mentions audit, thank citers,
fix wrong site descriptions.
Week 12. Publish Japanese cheesecake at home. Full technical audit.
Week 13. Quarterly scorecard. Prune or merge thin pages, reset next ninety
day plan from measured results, run full prompt tracking.

Publishing pace: one strong spoke a week beats five thin posts. Update
existing pages every week alongside new ones.

## 18. Free tool stack first

Start free. Pay only when a measured bottleneck appears.

1. Google Search Console. Indexing, queries, positions, coverage.
2. Bing Webmaster Tools. Bing indexing and AI search visibility signals.
3. Google Trends. Demand direction and seasonal timing, no fake volumes.
4. Google autocomplete, People Also Ask and related searches. Real phrasing.
5. PageSpeed Insights and Lighthouse. Speed and Core Web Vitals.
6. Rich Results Test and Schema Markup Validator. Schema checks.
7. ChatGPT, Gemini, Perplexity and Claude free tiers. Prompt tracking.
8. Pexels. Licensed pictures with credits.
9. GitHub and Vercel or similar free tiers. Version control and hosting.
10. A spreadsheet. Prompt tracking, scorecards and competitor gaps.

Paid tools later, only if needed: a keyword database for volume checks,
rank tracking at scale, and AI visibility tracking across many prompts.
Free data plus honest recording beats paid data nobody reads.
