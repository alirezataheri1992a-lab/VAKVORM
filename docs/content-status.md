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

Example reviews: see "Clickable mock with all pages" below. Until 2026-12-12 the mock had no invented reviews; the owner then asked for example reviews on the homepage and on the project pages.

Homepage v2 is the main version of the mock since 2026-12-12 (artifact version 37). v36 stays in the artifact's version history. v2 order: hero, Bouw/Interieur band with photos (and hover films), werkwijze planning, featured project, "Meer van ons werk" list, intake, footer with Instagram/TikTok icons. Audit report: https://claude.ai/artifact/U5HxeBKaUkWC2XgB6Bw9fG

The separate werkplaats section and the "U kiest wat wij doen" chooser were removed from the mock (2026-12-12). The two trust lines (erkend and verzekerd bouwbedrijf, garantie) now sit beside the intake form; the keurmerk name and warranty terms are still missing.

## Clickable mock with all pages (2026-12-12)

The mock now has 27 pages besides the homepage, published in the same artifact (version 55). Source and build: `design/mock/` (see its README). The rules of the previous section apply to all of it: none of the items below may go live before they are replaced by real content or confirmed by the owner.

### Owner-confirmed facts used in the mock

| Fact | Where | Source |
|---|---|---|
| Pouya Ghasemi has worked in the trade for 23 years | Over ons, BRIEF | Owner, 2026-12-12 |
| Nederdam has a network of qualified tradespeople; Nederdam arranges them and is responsible for their work | Nieuwbouw, verbouwing, over ons, FAQ | Owner, 2026-12-12 |
| Nederdam supports the whole new-build route: option choices, attending the handover, floors, kitchen, the move | Nieuwbouw page ("Van nieuwbouw tot thuis"), homepage band, intake option, nav | Owner, 2026-12-12 ("alles") |
| Pouya's personal story on Over ons, including that he holds the first conversation himself at the client's home and is only done once the punch list is finished | over-ons.html | Owner approved the text, 2026-12-12 ("Verhaal is goed") |
| Photo of Pouya | contact block on the homepage, Over ons (`img/team/`) | Supplied by the owner, 2026-12-12 |

### Example and concept content (replace or confirm before launch)

| Item | Where | Status |
|---|---|---|
| Four example reviews (Marieke en Joost, Sandra, Thomas, Fatima en Rob) with dates | homepage "Wat klanten zeggen na de oplevering", the four project pages | Invented for the mock at the owner's request. Each carries the small line "Voorbeeldteksten in dit ontwerp." / "Voorbeeldtekst in dit ontwerp." (the artifact may not present invented reviews as genuine). Replace with real reviews, with permission, before launch |
| Five project pages and the projects overview | projecten.html, project-*.html | Fictional projects. All details are invented: the 14-week planning in Utrecht, lead pipes, 60 by 60 tiles, four punch-list items, two days of fitting, the permit reason for the extension, the drawers behind the knee wall. The inloopkast project has no client quote |
| Two existing AI photos fit their project less well | kastenwand (looks like a walk-in wardrobe), bouw-uitbouw (looks British, decorative render) | Replace in the next photo round |
| Practice promises on the service pages | bouw, interieur, verbouwing, aanbouw-en-opbouw, badkamers, afbouw, maatwerkkasten, wandmeubels, complete-interieurs | Concept: inspecting the waterproofing before tiling, moisture measurement, re-measuring after plastering, samples, "Alleen afbouw kan ook". Owner confirms each |
| Contact page sentences | contact.html | Concept: "Kan hij niet opnemen, dan belt hij u terug", "Kantoor: voor algemene vragen, offertes en facturen", "Het eerste gesprek is meestal bij u thuis" |
| Privacy statement and terms | privacy.html, voorwaarden.html | Concept text, not reviewed by a lawyer |
| Werkwijze example weekly update and offer table | werkwijze.html | Examples with a dev label |
| Kennisbank articles (dragende muur, vergunning aanbouw, maatwerk of standaard) | kennisbank-*.html | Concept, about 3 minutes each; general information, links to the Omgevingsloket. Check before launch |
| Nieuwbouw page assumptions | nieuwbouw.html | Furniture = made to measure from the workshop plus loose furniture via the network; the first conversation is free and advice is part of the project; page aimed at buyers only; the six-item "before the closing date" checklist and the phase texts are concept |
| Mijn Nederdam | mijn-nederdam.html, header icon, menu, footer | Login page only; the form does not log in. The client portal (planning, offers, invoices, drawings) is a later feature |
| AI photo M-01 | Mijn Nederdam login | AI image, not Nederdam work |
| Photo placeholders with codes (B-, I-, P-, W-, K-, N-) | all subpages | 41 places after the compacting round (2026-12-12); prompts in `docs/fotos-genereren.md`. Removed with the cut sections: B-02..B-05, B-21, B-32, B-42, I-02..I-04, I-22, I-32, I-42, N-02, W-02, P1-03, P1-05, P1-07..P1-09, P2-02, P2-04, P2-07, P3-02, P3-04, P3-07, P4-02, P4-04, P4-07, P5-02, P5-04, P5-07, O-05..O-08, C-01. Project galleries are now 4:5 |
| Privacy page cookie statement | privacy.html | The line that the site uses no tracking cookies is unconfirmed; check against the real analytics setup before launch |
| Company number 06 42241075 next to Pouya's 06 44052905 | footer | Both numbers stay (owner, 2026-12-12). Rule since fase 3 (2026-12-13): every call action (header, mobile menu, action bar, hero, page ends) dials Pouya; the footer shows only the Nederdam number 06 42241075, without labels (owner, 2026-12-13). Check with Pouya that he can take all project calls |
| Contact page without the "Kantoor" block (owner, 2026-12-12) | contact.html | The office number and info@nederdambouw.nl are no longer on the contact page; the office number and e-mail stay in the footer. Check before launch that general questions, quotes and invoices still have a clear route (the contact form) |
| Replacement photos H-01, H-02, H-03, P4-01, P3-01 | hero, reviews, case, Bouw, Interieur, project pages | Prompts in `docs/fotos-genereren.md`, section "Eerst maken". The current images stay until the new ones arrive |
| Nieuwbouw phases as one room drawing (owner chose proposal C, 2026-12-13) | nieuwbouw.html, "Waar staat u nu?" | The five tabs with photo slots N-03 to N-07 are replaced by a line drawing of a generic room that builds up per phase while the text scrolls. It shows no Nederdam project. Proposals A and B were removed |
| Claim "U mag een deskundige meenemen naar de oplevering" (owner, 2026-12-13) | nieuwbouw.html, fase 3 Oplevering | Based on the guarantee schemes (Woningborg, SWK), which let the buyer bring an expert to the handover. Check the current wording of those schemes before going live. Nederdam calls this "meelopen bij de oplevering", not a keuring: Nederdam is not an independent inspector |
| Hidden hero photo slots (fase 2, 2026-12-12) | verbouwing, aanbouw-en-opbouw, afbouw, badkamers, maatwerkkasten, wandmeubels, complete-interieurs, nieuwbouw, project-inloopkast-zolder | The empty photo box at the top is hidden (`hidden` on `.ph-media`); the page opens with text. Turn it back on when B-10, B-20, B-30, B-40, I-20, I-30, I-40, N-01 or P5-01 arrives |
| Example weekberichten on the homepage and werkwijze (updated 2026-12-13) | index.html (section "Elke week hoort u van Pouya"), werkwijze.html hero | Three example messages from Pouya (weeks 4, 5, 6) to a fictional client "Sandra", labelled "Een voorbeeld." They are not a real project. Weeks 5 and 6 attach the AI images vak-bouw-800 and hero-voor-800 as progress photos; replace with real site photos. The caption says messages go via WhatsApp, e-mail or the channel the client prefers (owner, 2026-12-13) |
| Interieur I-05 uses the workshop photo | interieur.html | Shows `img/opt/int-frees-800.webp` (AI-generated demo image) in place of the placeholder. Replace with a real workshop photo before launch |
| Werkwijze photo W-01 dropped | werkwijze.html | The weekbericht replaced the "Zo blijft u op de hoogte" section and its photo slot |
| WhatsApp link to Pouya's 06 44052905 (wa.me/31644052905), added on the owner's request (2026-12-12) | homepage contact block ("Stuur een WhatsApp") and the mobile action bar on every page | Confirmed by the owner (2026-12-12): WhatsApp goes to Pouya's number |

No werkgebied pages in the mock (owner, 2026-12-12).

## Testimonial — important

`homeTestimonial` is **not a real customer review**. While `placeholder: true` the homepage
does not render it at all. Nederdam Bouw never publishes fabricated reviews.

Service area (owner, 2026-12-12): Nederdam works throughout the Netherlands. The line "Vanuit Utrecht, ook in Rotterdam, Amsterdam en de rest van Nederland" is removed from the mock. Production `src/` still names Rotterdam and Amsterdam (werkgebied pages, JSON-LD, page copy) and must be brought in line before launch.
