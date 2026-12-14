# The Path to AI Native

An open, practical map of the journey from first AI experiments to an AI native organisation, with free open source tools for each step.

Created by **Hassan Shuman**, enterprise and AI architect. Live at [pathtoainative.com](https://pathtoainative.com).

## What is here

- **The Path:** five stages (Curious, Assisted, Augmented, Orchestrated, AI Native), each with what good looks like, the capabilities needed, common traps and how to move on.
- **Building blocks:** data foundation, AI platform and gateway, agents and integration, TBM for AI, governance and guardrails, operating model and skills.
- **Tools:** open source tools that implement the building blocks.
- **Self check:** ten questions that place an organisation on the path. Runs entirely in the browser.
- **Downloads:** free slides, templates and checklists.

## Editing the content

Most content lives in plain data files, so you rarely need to touch the page code:

| File | What it holds |
| --- | --- |
| `src/config.ts` | Site name, your links (LinkedIn, email, GitHub) |
| `src/data/stages.ts` | The five stages |
| `src/data/blocks.ts` | The six building blocks |
| `src/data/tools.ts` | The open source tools and their repos |
| `src/pages/downloads.astro` | The downloads list |
| `src/pages/self-check.astro` | Self check questions |

## Running locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Deploying

AWS Amplify builds the site from this repo using `amplify.yml`. Connect the repo in the Amplify console, then add `pathtoainative.com` as a custom domain.

## Licence

- Code: [Apache 2.0](LICENSE). See [NOTICE](NOTICE).
- Written content, guides, slides and templates: [CC BY 4.0](LICENSE-CONTENT). Reuse freely with credit to "The Path to AI Native by Hassan Shuman".

The views, frameworks and tools in this repository are my own and are not affiliated with any employer.
