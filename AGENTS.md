# AGENTS

<skills_system priority="1">

## Available Skills

<!-- SKILLS_TABLE_START -->
<usage>
When users ask you to perform tasks, check if any of the available skills below can help complete the task more effectively. Skills provide specialized capabilities and domain knowledge.

How to use skills:
- Invoke: `npx openskills read <skill-name>` (run in your shell)
  - For multiple: `npx openskills read skill-one,skill-two`
- The skill content will load with detailed instructions on how to complete the task
- Base directory provided in output for resolving bundled resources (references/, scripts/, assets/)

Usage notes:
- Only use skills listed in <available_skills> below
- Do not invoke a skill that is already loaded in your context
- Each skill invocation is stateless
</usage>

<available_skills>

<skill>
<name>app-website-translation</name>
<description>High-quality, human-in-the-loop UI and marketing copy translation for mobile apps, web apps, and marketing sites. Builds and enforces a project glossary, follows Apple (and web) platform terminology per locale, handles plurals, gender, expansion, and formality. Use when translating in-app strings, website copy, or App Store/Play metadata so it reads at native level and does not break layouts. Triggers for locales, l10n, localization, i18n, strings, xcstrings, po/mo, JSON i18n, and “translate our app/website.”</description>
<location>project</location>
</skill>

<skill>
<name>frontend-design</name>
<description>Create distinctive, production-grade frontend interfaces with high design quality. Use this skill when the user asks to build web components, pages, artifacts, posters, or applications (examples include websites, landing pages, dashboards, React components, HTML/CSS layouts, or when styling/beautifying any web UI). Generates creative, polished code and UI design that avoids generic AI aesthetics.</description>
<location>project</location>
</skill>

<skill>
<name>geo-optimization</name>
<description>"Generative Engine Optimization (GEO) for AI search visibility. Optimize content to appear in ChatGPT, Perplexity, Claude, and Google AI Overviews. Use when optimizing websites, pages, or content for LLM discoverability and citation."</description>
<location>project</location>
</skill>

</available_skills>
<!-- SKILLS_TABLE_END -->

</skills_system>

## Known site facts (do not re-check)

- `www.compressvideoapp.com` → `compressvideoapp.com` 301 redirect works (confirmed by owner, 2026-11-25). The two-line `CNAME` file is intentional. A few GSC impressions on the www URL are normal; don't flag them.
- Build/deploy pipeline is the shared `website-deploy` tool (global command, `npm link` in `~/code/website-deploy`); site settings are in `website.config.js`, the npm scripts call it.
- GSC data: `npm run gsc` writes `gsc/*.csv`. Index status of pages: `npm run gsc:inspect` (URL Inspection API, same `service_account.json`); writes `gsc/indexing.csv` and `gsc/indexing-summary.txt`.

## Content dates

- Homepage date is manual: bump `SITE_CONTENT_UPDATED_ISO` in `build/constants.js` whenever `build/en.json` or `build/ja.json` copy changes (it drives the footer date, JSON-LD `dateModified` and sitemap `lastmod` for `/` and `/ja/`).
- Guide pages use their own `updated` field; the guides hub uses the newest guide date. Bump a guide's `updated` when its content changes.

## Locales

- Site locales: `en` (default) and `ja` (home `/ja/`, guides `/ja/guides/<english-slug>/`, sources `build/ja.json` + `build/guides/ja/*.json`, each with `en_slug`). Every English guide must have a `ja` twin — add both when creating a guide.
- German (`de`, added 2026-12-09): home `/de/`, guides `/de/anleitungen/<german-slug>/`, sources `build/de.json` + `build/guides/de/*.json` (each with `en_slug`). Partial guide set on purpose: German does NOT need a twin for every English guide. Rollout order, open checks and the 2027-01-27 go/no-go checkpoint are in `keywords/locales-plan.md` — read it before touching locales.
- Translation glossary: `keywords/glossary.tsv` (use with the `app-website-translation` skill). JP in-app button labels are not verified on a device, so JP copy describes actions instead of quoting button names.
