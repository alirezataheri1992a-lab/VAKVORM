# Nederdam Bouw — Content status (what is still missing)

Rule: **missing content is hidden, never shown as a placeholder.** No "foto volgt", no
sample review, no KvK 00000000, no @account. Each item below switches on by itself (or with
one small edit) once the real content is supplied.

| Item | Where | Status | What switches it on |
|---|---|---|---|
| **Photography** | homepage slots in `src/lib/media.ts`; `ProjectMedia` on other pages; hero video | No real photography yet. Image positions show architectural line drawings (`ArchDrawing`); the hero video is temporary Pexels stock | Add real Nederdam photos: set `src` + `alt` in `src/lib/media.ts` (homepage) or in Sanity. Replace the hero clip (see `docs/video-sources.md`). |
| **Projects** | Sanity / `src/lib/projects.ts` (empty) | No real projects yet — the homepage section is hidden, /projecten shows "in voorbereiding" | Publish a project (`published: true`, real photos). The homepage "Uitgelichte projecten" appears automatically. |
| **Review** | `src/lib/testimonials.ts` (`homeTestimonial`) | No real review — the section is not rendered while `placeholder: true` | Replace with a real review (with permission) and set `placeholder: false`. |
| **Certification** | footer line "Erkend bouwbedrijf" | Confirmed; name and logo not supplied | Add the logo to `/public/brand/` and name it where useful (footer, over-ons). |
| **Warranty / insurance** | footer line | Confirmed; terms and cover not supplied | Add the terms to /over-ons once known. |
| **Own workshop** | homepage, footer | Confirmed | — |
| **Instagram account** | `instagram` in `src/lib/site.ts` (or Sanity) | Not supplied — every Instagram link is hidden | Set the account name (without @); links and `sameAs` switch on. |
| **TikTok account** | not yet in `src/lib/site.ts` | Not supplied — the v2 mock shows a TikTok icon in the footer and menu with `href="#"` | Supply the handle; until then production hides the icon. |
| **KvK number** | footer | **Supplied by the owner: 09180197** (2026-12-12). Shown in the homepage design mock; not yet in the production footer | Add `KvK 09180197` to the footer bottom row when the design is built into `src/`. |
| **Response time** | hero line under the CTA, intake confirmation, closing lead | **Supplied by the owner: binnen 3 werkdagen** (2026-12-12). Used in the homepage design mock | Use the same wording in the production intake confirmation and contact page. |
| **Verhuizing (nieuwbouw)** | `src/lib/nieuwbouw.ts` (step "Verhuizen & thuis", trade list, intake option) | **Idea in development** — on the site at the owner's request | Confirm before launch that Nederdam (or a partner) arranges the move; otherwise remove the step, trade and intake option. |
| **Söhne / Canela** | `src/lib/fonts.ts` | Licensed fonts not in the repo; Hanken Grotesk and Newsreader stand in | Add the licensed files and switch to `next/font/local` in that one file. |
| **Contact details** | `src/lib/site.ts` / Sanity `siteSettings` | `info@nederdambouw.nl`, `06 42241075` | Make sure the mailbox exists (also `INQUIRY_TO` in the host); add an address only if confirmed. Confirmed locations (2026-12-12): based in Utrecht, interior workshop in Barneveld; street addresses not supplied. |

## Fictional demo content in the homepage design mock

Owner's decision (2026-12-12): the homepage design mock (https://claude.ai/artifact/7oagu7VkWvAzJkh3FGHo9Y)
shows fictional demo projects and AI-generated photos without labels, so the experience can be judged
with realistic content. **None of this may go live.** Before launch every item below is replaced by a
real project with real photos, or removed. Production `src/` keeps the rule above.

| Demo item | Where in the mock | Photo |
|---|---|---|
| Open benedenverdieping met lichtstraat, Utrecht (jaren-dertigwoning, 14 weken) | "Het laatste project" | AI images already in the mock: hero tijdens/na and the workshop photo |
| Badkamer in een bovenwoning | "Meer van ons werk", row 1 | AI photo in the mock (prompt 1) |
| Kastenwand met werkplek | "Meer van ons werk", row 2 | To generate: `docs/foto-prompts.md` |
| Uitbouw met lichtstraat | "Meer van ons werk", row 3 | To generate: `docs/foto-prompts.md` |
| Inloopkast op zolder | "Meer van ons werk", row 4 | To generate: `docs/foto-prompts.md` |
| AI photos without "Sfeerbeeld"/"Studiebeeld" labels | hero, Bouw/Interieur band under the hero (prompts 6 and 7), project chapters, row 1 | Replace with real Nederdam photos before launch |
| Example planning (two lanes, Bouw and Interieur side by side) | "Terwijl wij bouwen, maken we uw interieur" (werkwijze, with the three client decision moments) | No photo. Phases only, no durations. Phases and the three client decision moments confirmed by the owner (2026-12-12) |

| Contact person Pouya Ghasemi (name supplied by the owner, 2026-12-12), leads the projects and works on them himself (owner, 2026-12-12); copy "Hij leidt uw project en werkt zelf mee…", direct mobile 06 44052905 (owner, 2026-12-12) shown beside his name in the intake, the questions block and the thank-you screen; header, footer and action bar keep the company number 06 42241075, monogram tile instead of a photo | beside the intake form, the "Wat er daarna gebeurt" steps, the thank-you screen and the questions block | Owner supplies a photo (or an AI portrait for the mock until then) |
| Answers in "Vragen die we vaak krijgen": pricing (offerte per onderdeel, vaste prijs plus stelposten), vergunning (Nederdam arranges it), architect (Nederdam draws the design itself), living at home during the work, garantie (term and conditions "in de offerte") | questions block before the intake | Draft copy written for the mock. The owner confirms or corrects each answer; the warranty term is still not supplied and is not stated |
| Stock hover films (Mixkit, Mixkit License): clip 1459 "Construction workers at a house under construction" on Nederdam Bouw, clip 39684 "Hand of a carpenter leveling a wooden board" on Nederdam Interieur | Bouw/Interieur band, plays on hover (desktop only) | Not Nederdam work. Replace with own footage from a building site and from the werkplaats in Barneveld before launch |

No reviews or client quotes were invented, not even in the mock.

Homepage v2 is the main version of the mock since 2026-12-12 (artifact version 37). v36 stays in the artifact's version history. v2 order: hero, Bouw/Interieur band with photos (and hover films), werkwijze planning, featured project, "Meer van ons werk" list, intake, footer with Instagram/TikTok icons. Audit report: https://claude.ai/artifact/U5HxeBKaUkWC2XgB6Bw9fG

The separate werkplaats section and the "U kiest wat wij doen" chooser were removed from the mock (2026-12-12). The two trust lines (erkend and verzekerd bouwbedrijf, garantie) now sit beside the intake form; the keurmerk name and warranty terms are still missing.

## Testimonial — important

`homeTestimonial` is **not a real customer review**. While `placeholder: true` the homepage
does not render it at all. Nederdam Bouw never publishes fabricated reviews.

Service area (owner, 2026-12-12): Nederdam works throughout the Netherlands. The line "Vanuit Utrecht, ook in Rotterdam, Amsterdam en de rest van Nederland" is removed from the mock. Production `src/` still names Rotterdam and Amsterdam (werkgebied pages, JSON-LD, page copy) and must be brought in line before launch.
