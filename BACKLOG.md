# Backlog

Work top to bottom. Each item should end with `npm run build` passing and a commit.

## 1. Real links
- [ ] Set `linkedin` in `src/config.ts` to Hassan's profile URL (ask Hassan)
- [ ] Set `email` if Hassan wants one shown (ask Hassan)
- [ ] Check every repo in `src/data/tools.ts` is public; mark private ones as `status: 'coming'`

## 2. Industries section
- [ ] Create `src/data/industries.ts` with: slug, name, summary, use cases per stage (one or two per stage), regulations that shape AI, reference build (name, repo or "coming"), status (`build` or `use-cases`)
- [ ] Industries and status:
  - Insurance: `build` (underwriting-copilot-llama, specialty-insurance-ai-reference). Regulation: FCA Consumer Duty, PRA model risk expectations, EU AI Act, UK GDPR
  - Banking and financial services: `build` (new repo, see item 2b). Regulation: FCA Consumer Duty, PRA SS1/23 model risk management, AML rules, EU AI Act, UK GDPR
  - Health and life sciences: `build` (new repo, see item 2c). Regulation: MHRA software as a medical device, NHS data security standards, clinical safety standards, UK GDPR
  - Transport and logistics: `use-cases` only (generic: shipping and customs document extraction, maintenance copilots, disruption planning)
  - Public sector: `use-cases` only (casework triage, correspondence drafting, policy search)
- [ ] Pages: `/industries/` index and `/industries/[slug]/` with use cases by stage, regulations, reference build and the two buttons (do it yourself, talk to Hassan)
- [ ] Home page: add a "Choose your industry" row of cards under the path map
- [ ] Add "Industries" to `NAV` in `src/config.ts`
- [ ] Verify regulation names against official sources before publishing; keep claims general

### 2b. Banking reference build (separate repo)
- [ ] New repo `Hass1966/banking-complaints-copilot` (or AML alert triage): Python, synthetic data, RAG over policy documents, agent drafts responses, human approval step, evaluation tests, Consumer Duty checks as guardrails
- [ ] README with problem, AWS style deployment diagram, deploy guide, production readiness section

### 2c. Health reference build (separate repo)
- [ ] New repo `Hass1966/clinical-letter-copilot`: dictation to structured clinic letter (speech to text plus LLM), synthetic patients only, clinician approval step, evaluation tests
- [ ] Confirm with Hassan which earlier speech model work, if any, can be reused

## 3. Architecture diagrams
- [ ] One SVG deployment diagram per building block in `public/diagrams/`, AWS reference architecture style (CloudFront, WAF, ALB, compute across two AZs, managed databases Multi AZ, observability)
- [ ] Replace the text list on each building block page with the diagram, keep the component list underneath
- [ ] Add draw.io source files so visitors can edit them (CC BY 4.0)
- [ ] Azure and GCP variants later

## 4. Tool pages
- [ ] Route `/tools/[slug]/` for each tool: problem, diagram, demo GIF or short video, 15 minute deploy guide, production readiness (what is done, what is not), repo link, talk to Hassan
- [ ] Tools index cards link to these pages

## 5. Downloads
- [ ] Poster as a designed PDF (A4 and A3) in `public/downloads/`
- [ ] Executive briefing deck (PowerPoint, 10 to 12 slides) with Hassan's name and CC BY 4.0 on every slide
- [ ] AI token cost calculator (Excel)
- [ ] AI use case prioritisation workbook (Excel)
- [ ] Acceptable use policy template (Word)
- [ ] Flip each item to `live: true` with an `href` in `downloads.astro` as it lands

## 6. Insights (articles)
- [ ] Astro content collection for Markdown articles in `src/content/insights/` (title, date, summary, stage, industry tags)
- [ ] `/insights/` index, article page, RSS feed (`@astrojs/rss`)
- [ ] First articles: "What AI native actually means", "Five stages to AI native", "TBM for AI: what your AI really costs"
- [ ] Add "Insights" to `NAV`

## 7. Email capture for larger downloads
- [ ] Simple form (name, email, organisation) that unlocks the deck and workbooks
- [ ] Backend: AWS Lambda plus Amazon SES (or DynamoDB) in Hassan's own AWS account; no third party tracking
- [ ] Privacy notice explaining what is stored and why

## 8. Self check upgrades
- [ ] Score per area (strategy, governance, data, platform, cost, people)
- [ ] Simple chart of the scores
- [ ] Downloadable PDF result with the site name and Hassan's name
- [ ] Optional: link each low area to its building block page

## 9. SEO and hygiene
- [ ] `@astrojs/sitemap`, robots.txt
- [ ] Social preview image (1200 x 630) with the path map and Hassan's name
- [ ] Person and WebSite structured data (JSON-LD)
- [ ] Privacy page; simple analytics (CloudFront logs or Plausible), no cookie banner needed if no cookies
- [ ] Lighthouse check: accessibility and performance above 90

## 10. Cross linking
- [ ] In the `hassanshuman` repo, add a prominent link and card to pathtoainative.com
- [ ] Each tool repo README links back to its page on pathtoainative.com
