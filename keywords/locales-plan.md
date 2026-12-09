# Locales plan — compressvideoapp.com

Written 2026-12-09. Read this before adding a locale or more German guides. Update it when a step is done.

## Decision (2026-12-09)

- **German (`de`) added** as the third locale, with the homepage and the first 6 guides.
- **Spanish: no.** Revisit only if GSC shows real impressions from Spanish-speaking countries.
- Other languages (fr, pt, ko, zh-Hant, it): no. Demand is at noise level.

### Why (Google Trends, worldwide, past 12 months, sum of 3 phrasings per language)

| Language | Interest | Weeks with data (of 53) |
|---|---|---|
| English | ≈ 6× Japanese (separate chart: en 69 · ja 11 · de 5 · es 2) | 53 |
| Japanese | 60 | 51 |
| German | 29 | 35 |
| Spanish | 9 | 15 |
| French | 3 | 6 |
| Portuguese | 1 | 3 |

Phrase sets used (Trends `+` operator):
- ja: `動画 圧縮 iphone + 動画 容量 小さく iphone + 動画 サイズ 小さく iphone`
- de: `video komprimieren iphone + video verkleinern iphone + videos komprimieren iphone`
- es: `comprimir video iphone + reducir tamaño video iphone + comprimir videos iphone`
- en: `compress video iphone + reduce video size iphone + make video smaller iphone`

Notes: one phrasing per language badly underestimates German (9 vs 55 for Japanese) — always measure with several. German is ≈ half of Japanese and ≈ 3× Spanish. German SERPs for the head terms are crowded (Apple Support + localized pages of CleverFiles, Filmora, UPDF, Apeaksoft); long-tail "too large to send" queries are weak. Expectation: about half of what the Japanese locale brings (ja ≈ 10 clicks / 90 days as of 2026-12-07).

## German: what exists

- `build/de.json` — homepage, full translation. FAQ items whose guide is not translated yet have `"guide": ""`.
- `build/constants.js` — `'de'` in `LANGUAGES`; guides under `/de/anleitungen/<german-slug>/` (`GUIDE_LOCALE_CONFIG.de`).
- `build/guides/de/*.json` — each file has `en_slug` (hreflang pairing).
- Glossary: `keywords/glossary.tsv`, columns `de-DE` and `de_verified`. Register: **du**. iOS terms in the German column are standard Apple wording written from memory, not checked on a German device.

| German slug | `en_slug` |
|---|---|
| video-komprimieren-iphone | how-to-compress-a-video-on-iphone |
| video-verkleinern-iphone-ohne-qualitaetsverlust | how-to-reduce-video-size-on-iphone-without-losing-quality |
| video-zu-gross-zum-senden-iphone | video-too-large-to-send-on-iphone |
| grosses-video-per-e-mail-senden-iphone | how-to-email-a-large-video-from-iphone |
| video-fuer-whatsapp-komprimieren-iphone | how-to-compress-a-video-for-whatsapp |
| video-in-hevc-umwandeln-iphone | how-to-convert-video-to-hevc-on-iphone |

Unlike Japanese, German does **not** need a twin for every English guide. Links between German guides use German slugs only; never link a German page to a guide that has no German version.

## German: to do

### Before / right after publishing
- [ ] `npm run deploy` (runs validate, which could not be run in the cloud session: `sharp` binary mismatch).
- [ ] `npm run site:preview` to generate `de/site_preview.png` (until then the English preview image is used for og:image).
- [ ] Search Console → URL Inspection → Request indexing for `/de/`, `/de/anleitungen/` and the 6 guides.
- [ ] Check the German App Store listing (title, subtitle, description wording) and update `de.json` header/download block + glossary rows `app_store_title`, `app_store_subtitle`.
- [ ] Check German iOS terms (Fotos, Dateien, Video aufnehmen, Maximale Kompatibilität, Zuletzt gelöscht, Infotaste) and German in-app button labels on a device. Copy currently describes actions instead of quoting labels (glossary row `app_buttons`). If verified, quote the real labels in steps.
- [ ] Have a native speaker skim the homepage and one guide (translation was done without native review).

### Next guides, in this order (only after the checkpoint below says go)
| # | English guide | Proposed German slug | Why |
|---|---|---|---|
| 1 | how-to-free-up-iphone-storage-from-videos | iphone-speicher-voll-videos-verkleinern | "iPhone Speicher voll" is a common German phrasing |
| 2 | how-to-trim-and-compress-a-video-on-iphone | video-kuerzen-und-komprimieren-iphone | supports the head guide |
| 3 | how-to-send-a-large-video-from-iphone-to-android | grosses-video-vom-iphone-an-android-senden | |
| 4 | how-to-check-video-size-on-iphone | videogroesse-anzeigen-iphone | |
| 5 | what-is-mail-drop-on-iphone | was-ist-mail-drop-iphone | |
| 6 | how-to-send-a-long-video-from-iphone | langes-video-senden-iphone | use WhatsApp, not LINE, in the methods table |
| 7 | how-to-lower-video-quality-on-iphone | videoqualitaet-reduzieren-iphone | |
| 8 | how-to-make-a-video-smaller-for-discord | video-fuer-discord-verkleinern | |
| – | how-to-send-a-long-video-on-line | (skip) | LINE is not used in German-speaking countries |

When a guide is added: set the matching `"guide"` in `build/de.json` → `seo.faq`, add it to `related` of neighbouring German guides, and update the `guides.intro` / hub description in `de.json`.

## Checkpoint: 2027-01-27 (about 7 weeks after launch)

Run `npm run gsc` and `npm run gsc:inspect`, then:
1. **Indexing.** Are the German pages "Submitted and indexed"? If not, fix that first (two English guides stayed "unknown to Google" for weeks).
2. **Go / no-go for more German guides.** Go if German pages have ≥ 100 impressions in total or any clicks from deu / aut / che. Otherwise wait another 6 weeks and do not write more.
3. **Spanish.** Reconsider only if `gsc/countries.csv` shows ≥ 50 impressions from esp / mex / arg / col combined. As of 2026-12-07 it was 10.
4. Compare with the 8 pages added on 2026-12-09 (Mail Drop, LINE, long video, lower quality in en + ja): if those outperform German, put the next effort there instead.

## Adding any other locale later (checklist)

1. Measure demand with 3+ phrasings per language in Google Trends against the Japanese set above.
2. Translation: use the `app-website-translation` skill, one locale per session, glossary column first.
3. `build/<code>.json` (copy structure from `en.json`), add the code to `LANGUAGES`, add `GUIDE_LOCALE_CONFIG.<code>`.
4. Guides in `build/guides/<code>/` with `en_slug`; start with the 6 guides listed above.
5. `npm run build && npm run validate && npm run sitemap`, then request indexing.
