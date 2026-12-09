# Keyword map — compressvideoapp.com (en)

Method: Google autocomplete expansion (seeds: "compress video iphone", "how to reduce video size on iphone", "video too large to send", "how to make a video smaller", "how to send a large video from iphone", "video compressor app") + SERP review + platform limits. No paid volume tool was used: priority = intent × fit × autocomplete prominence, not absolute volume. Re-rank with GSC data (`npm run gsc`) after 4–6 weeks.

Intent filter: only queries where the searcher has a video on an iPhone that is too big *right now* — they convert to an install. Excluded: Windows/PC/Android/online-tool intent ("video compressor app for pc", "compress video online").

## Primary (homepage)
| Keyword | Intent | Target |
|---|---|---|
| compress video iphone | transactional | `/` + guide 1 |
| video compressor app for iphone | transactional (app) | `/` |
| reduce video size iphone | how-to → app | `/` + guide 2 |
| video file compressor | brand / app | `/` (title) |
| compress video iphone free / app | transactional | `/` FAQ pricing |

## Long tail → one guide each
| # | Guide slug | Head keyword | Long tail covered |
|---|---|---|---|
| 1 | how-to-compress-a-video-on-iphone | how to compress a video on iphone | compress video iphone app, shortcut, imovie, online, free |
| 2 | how-to-reduce-video-size-on-iphone-without-losing-quality | reduce video size iphone without losing quality | after recording, in photos, iphone 15/17 |
| 3 | how-to-email-a-large-video-from-iphone | video too large to send by email | make a video smaller to email on iphone, gmail 25 MB, mail drop |
| 4 | video-too-large-to-send-on-iphone | video too large to send iphone | imessage, text, messenger, video too long to send iphone |
| 5 | how-to-compress-a-video-for-whatsapp | video too large to send on whatsapp | compress video for whatsapp iphone |
| 6 | how-to-make-a-video-smaller-for-discord | how to make a video smaller for discord | 20 MB limit, send on discord |
| 7 | how-to-send-a-large-video-from-iphone-to-android | send large video iphone to android | blurry video iphone to android, compress video iphone to android |
| 8 | how-to-trim-and-compress-a-video-on-iphone | trim and compress video iphone | video too long to send, cut video smaller |
| 9 | how-to-free-up-iphone-storage-from-videos | videos taking up storage iphone | reduce 4K video size, shrink screen recordings |
| 10 | how-to-convert-video-to-hevc-on-iphone | convert video to hevc iphone | h.264 to hevc, high efficiency |

## Facts used in copy (keep current)
- Gmail attachment limit 25 MB (larger → Drive link); Outlook.com 20 MB; Apple Mail Drop up to 5 GB, link expires after 30 days
- Discord free upload limit 20 MB since 2026-08-13 (was 10 MB); Nitro Basic 50 MB; Nitro 500 MB
- WhatsApp documents up to 2 GB; video sent as media is recompressed by WhatsApp
- iPhone camera: ~60 MB/min 1080p30, ~170–190 MB/min 4K30, ~400 MB/min 4K60 (HEVC; exact numbers in Settings → Camera → Record Video)
- App screenshot example: 1.7 MB → 240 KB (86% smaller)

## Google Trends pass (2026-11-25, past 12 months)
Source: Google Trends related queries (worldwide) + head-to-head comparisons (US). Numbers are Trends relative interest, not volumes.

Relative US interest, same chart: `compress video iphone` 62 · `video too large to email` 6. Second chart: `reduce video size iphone` 36 · `video too large to email` 12 · `compress video for discord` 6 · `compress video for email` 4 · `how to send large video from iphone` 1.
→ Rough scale: compress video iphone ≈ 10× email-too-large; reduce video size iphone ≈ 3×; Discord ≈ ½.

### New pages (gaps)
| Candidate slug | Head keyword | Trends signal | Notes |
|---|---|---|---|
| how-to-check-video-size-on-iphone | how to check video size on iphone | rising +70% (iphone video size) | Easy how-to (Photos ⓘ / Files), natural hand-off: "too big? compress it" |
| what-is-mail-drop-on-iphone | what is mail drop / mail drop iphone | rising +90% (what is mail drop in email) | Email-cluster support page; links to email guide |
| best-video-compressor-app-for-iphone | best video compressor app for iphone | top for "video compressor app"; "app to reduce video size" rising +50% | Commercial comparison; honest criteria, our app included |

### Phrases to fold into existing pages
| Phrase (Trends) | Page |
|---|---|
| how to email a video that is too large · video too large to email · how to send a video that is too large for email · compress iphone video for email | email guide (title/H2/FAQ) |
| how to send a video that is too large / too big | video-too-large guide |
| how to make video smaller on iphone · make video file smaller · shrink video size | `/` + compress-on-iphone guide |
| reduce video mb size · reduce file size of video | reduce-without-quality guide |
| how to compress video files without losing quality (rising +140%) | reduce-without-quality guide |
| app to reduce video size · video size compressor app | `/` |

Still excluded (intent filter above): online / free online, android, pc, mp4 converters, pdf.

## GSC + Trends pass (2026-12-09)
Source: `npm run gsc` (2026-09-09 → 2026-12-07) + Google Trends, past 12 months. Trends numbers are relative and comparable only inside one chart.

EN, worldwide, benchmark `reduce video size iphone` 55–60: `mail drop iphone` 65 · `send long video iphone` 56 · `lower video quality iphone` 10 · `compress video for instagram` 6 · `video compressor app iphone` 5 · `airdrop video quality` 4 · `imessage video too long` 0 · `compress screen recording iphone` 0.
JA, Japan, benchmark `動画 圧縮 iphone` 33: `line 動画 送れない` 52 · `mail drop` 12 · `画面録画 容量` 5 · `iphone 動画 送れない` 1.
Locales, worldwide: `動画 圧縮 iphone` 55 · de `video komprimieren iphone` 9 · es `comprimir video iphone` 6 · fr 2 · zh-Hant 2 · ko 1 · it 1 · pt 0 → no third locale for now.

### Guides added 2026-12-09 (en + ja)
| # | Guide slug | Head keyword | Notes |
|---|---|---|---|
| 12 | what-is-mail-drop-on-iphone | what is mail drop / mail drop iphone | Informational; hand-off = "attach a compressed copy instead of a 30-day link". JA covers 「mail drop 受け取り方 gmail」 |
| 13 | how-to-send-a-long-video-from-iphone | how to send a long video from iphone | Methods roundup (AirDrop, iCloud Link, Mail Drop, chat app, compress). Keep `video-too-large` about the error + limits to avoid overlap |
| 14 | how-to-lower-video-quality-on-iphone | how to lower video quality on iphone | Camera settings + existing videos + screen recordings (JA 「画面録画 画質 下げる」) |
| 15 | how-to-send-a-long-video-on-line | line 動画 送れない (JA-first) | LINE limit is length (5 min), not size; compression helps only for the file route / slow uploads |

### Facts added (keep current)
- Mail Drop: 5 GB per message, link 30 days, 1 TB total, does not use iCloud storage (Apple Support "Mail Drop limits")
- iCloud Link (Photos): expires after 30 days, needs iCloud Photos, not available in every region (Apple Support)
- LINE: chat video cut at 5 minutes (consistent across JP tests); file send ≈ 1 GB (user reports, not in LINE help); chat video size limit not published
- MMS: Verizon 3.5 MB video; other US carriers ≈ 1 MB; iMessage: no official limit, ≈ 100 MB commonly reported; Messenger files 100 MB (raised from 25 MB in 2025, sources disagree)

## Locales
Decision, Trends data per language, German rollout plan and checkpoint: `keywords/locales-plan.md`.
