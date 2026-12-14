# CLAUDE.md

Context for Claude Code working in this repository.

## What this is

The Path to AI Native (pathtoainative.com) by Hassan Shuman: an open framework for the journey from first AI experiments to an AI native organisation, with free open source tools for each step. It is a personal portfolio piece. Hassan's name must appear on every page and every download.

Audience has two doors:
- **Builders** (techies): clone the open source tools and deploy them themselves.
- **Leaders** (non technical): like what they see and contact Hassan for help tailoring and deploying.

## Hard rules

- **No dashes as punctuation** in any written copy (no em dashes, no en dashes, no " -- "). Use commas, colons or full stops. Hyphens inside URLs and code are fine.
- **British English** (organisation, optimise, programme).
- **No employer or client material.** Never name any employer, past or present client, or use any of their material, frameworks or data. Everything here is original work built with synthetic data.
- **No client names.** Describe past work by client type only.
- **Stay on topic.** The site is about the framework and the tools; no personal career updates.
- The contact button says "Talk to Hassan". Do not add pricing, paid services or "hire me" wording.
- Keep the footer disclaimer that the site is not affiliated with any employer.
- Licences: code Apache 2.0 (LICENSE, NOTICE), content CC BY 4.0 (LICENSE-CONTENT). Every download carries "The Path to AI Native by Hassan Shuman, CC BY 4.0".
- Architecture diagrams follow AWS reference architecture style: tiers, load balancers, redundant servers across availability zones, scalable managed databases. Not just a logical view.

## Stack

- Astro (static site), no UI framework. Plain CSS in `src/styles/global.css`.
- Deployed by AWS Amplify from `main` using `amplify.yml` (build output `dist/`).
- `npm run dev` for local preview, `npm run build` must pass before every commit.

## Where content lives

| File | Holds |
| --- | --- |
| `src/config.ts` | Site name, author, links (LinkedIn, email, GitHub, personal site) |
| `src/data/stages.ts` | The five stages: Curious, Assisted, Augmented, Orchestrated, AI Native |
| `src/data/blocks.ts` | Six building blocks, including TBM for AI (never call it "AI FinOps") |
| `src/data/tools.ts` | Open source tools, their stage, block and repo |
| `src/pages/downloads.astro` | Downloads list |
| `src/pages/self-check.astro` | Self check questions and scoring (client side only) |

Prefer adding data to these files over hard coding content in pages.

## Related repos (all under github.com/Hass1966)

- `finopsmind-py`: TBM for AI tool
- `underwriting-copilot-llama`: Llama LoRA fine tuning plus RAG, insurance
- `specialty-insurance-ai-reference`: underwriter agents reference
- `ai-architecture-playbook`: principles, standards, governance, reference architectures
- `hassanshuman`: Hassan's personal site (should link here)

## Work to do

See `BACKLOG.md`. Work top to bottom unless told otherwise. Tick items off as they are done.
