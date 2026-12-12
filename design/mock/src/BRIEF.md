# Brief: Nederdam pagina's (klikbare ontwerp-mock)

Je schrijft pagina's voor de website-mock van **Nederdam Bouw & Interieur**. De homepage is af en is de stijlbron. Alle pagina's samen worden één klikbare mock.

## Waar alles staat

- Map: `/tmp/claude-0/s/909455701915/scratchpad/home3/` (hierna: ROOT).
- Homepage: `ROOT/index.html`. Lees hem niet helemaal, want hij is groot (SVG's). Gebruik grep als je iets wilt zien.
- Je schrijft **alleen** in je eigen bestanden: `ROOT/src/pages/<slug>.html` en `ROOT/src/prompts/<groep>.md`.
- **Niet aanpassen:** `index.html`, `src/build.py`, `src/pages.css`, `src/pages.js`, en pagina's van anderen. Heb je een extra stijl nodig, zet dan een `<style>` bovenaan je pagina-inhoud, gescoped op `.pg--<slug>`. Houd dat klein, en hergebruik eerst wat er al is.
- Bouwen: `python3 ROOT/src/build.py` maakt `ROOT/<slug>.html` van elke bron.
- **Voorbeeldpagina's (lees deze eerst):** `src/pages/verbouwing.html` (dienstpagina) en `src/pages/mijn-nederdam.html`. Bekijk `src/pages.css` voor alle componenten.

## Paginabron

De eerste regel is een meta-commentaar, daarna komt de inhoud van `<main>`:

```
<!--meta {"title": "Badkamers", "desc": "Meta description van 140 tot 160 tekens.", "nav": "bouw", "js": []} -->
```

- `nav`: `bouw`, `interieur`, `werkwijze`, `projecten`, `over-ons` of leeg. Dit markeert het menu.
- `js`: optioneel `"vak"` (hover-film), `"plan"` (de planning tekent zich), `"intake"` (het intakeformulier).

Shortcodes:

- `{{plh|CODE|4/3|Korte omschrijving van de foto}}`: een fotoplek met code. De code moet ook in je promptbestand staan.
- `{{pic|CODE|3/2|img/opt/bestand.webp|alt-tekst}}`: een echte foto in hetzelfde kader. Bestaande foto's: `img/opt/hero-voor-1536.webp` (benedenverdieping tijdens de bouw), `hero-na-1536.webp` (dezelfde ruimte af, wandkast rond haard), `int-frees-800.webp` (eiken rand frezen in werkplaats), `project-badkamer-800.webp`, `kastenwand-1200.webp`, `bouw-uitbouw-1000.webp`, `vak-bouw-1536.webp` (aanbouw in afbouw, open pui), `vak-interieur-1536.webp` (wandkast donker eiken). Gebruik ze waar ze echt passen. Herhaal niet steeds dezelfde.
- `{{endcta|Titel|Tekst}}`: de afsluitende donkere band met de knop en Pouya's nummer. Elke pagina eindigt hiermee, behalve de juridische pagina's en de aanvraagpagina.
- `{{intake}}`, `{{plan}}`, `{{reviews}}`, `{{vak}}`: secties uit de homepage. `{{intake}}` heeft `"js":["intake"]` nodig, `{{plan}}` heeft `"js":["plan"]` nodig en `{{vak}}` heeft `"js":["vak"]` nodig.
- `{{arrow}}` (pijl in links) en `{{arrow_btn}}` (pijl in knoppen).

Componenten in `pages.css`: `.ph` (paginakop met `.bc` kruimelpad, h1, `.lead`, `.acts`, `.ph-grid`), `.mlijn` (maatlijn onder de kop, met `--b` of `--i` voor de discipline), `.sec`, `.sec--alt` (papier-2 band), `.sec--dark`, `.sec-head`, `.split`, `.scope`, `.steps`, `.facts`, `.go` (doorlinks), `.more`, `.pgrid` en `.pc` (projectkaarten), `.flt` (filter), `.pj-gal`, `.chap`, `.pj-quote`, `.pn` (vorige/volgende), `.prose`, `.art` en `.art-aside`, `.toc`, `.kb` (kennisbanklijst), `.ppl` (mensen), `.ct` (contact). Uit de homepage komen ook `.faq`, `.faq-in`, `details.qa` (kopieer de markup uit verbouwing.html), `.btn`, `.h2`, `.lead`, `.ds ds--b` / `.ds ds--i` (disciplinelabel in brons of olijf) en `.dev` (stippellijn-label "Voorbeeld ...").

## Huisstijl en ontwerpregels

- Lichte papiergrond, charcoal alleen strategisch. Brons is de primaire knop. Olijf hoort bij Interieur, brons bij Bouw.
- Alleen de grotesk (Hanken Grotesk). **Geen serif**, de eigenaar heeft die afgewezen.
- Lees `/home/user/VAKVORM/.claude/skills/impeccable/reference/craft-floor.md` voordat je gaat bouwen. Belangrijkste regels: geen eyebrow of kicker boven een kop; geen rij gelijke kaarten met icoon, kop en tekst als paginastructuur; geen sectienummers tenzij de volgorde informatie draagt; geen emoji of unicode als icoon; geen gekleurde border-left; één bewegingsmoment per pagina (dat is de maatlijn, die zit al in de CSS).
- Gebruik vooral hairlines (1px `var(--line)`), ruime witruimte en grote koppen. Wissel de opbouw per pagina af, zodat niet alles hetzelfde ritme heeft.
- UX: elke pagina heeft één duidelijke hoofdactie (Start uw project → `aanvraag.html`) en Pouya's nummer. Kruimelpad bovenaan. Doorlinks naar verwante pagina's onderaan. Koppen beschrijven wat er staat. Links zeggen waar ze heen gaan. Formulieren hebben labels, foutmeldingen en `autocomplete`.
- Toegankelijkheid: één h1, logische kopvolgorde, `aria-labelledby` op secties, alt-teksten die beschrijven wat er te zien is, contrast minimaal 4,5:1.
- Test op 320, 390, 768, 1181 en 1440 px breed: geen horizontale scroll en geen console-fouten. Playwright staat op `/opt/node22/lib/node_modules/playwright/index.mjs`. Installeer niets. `chromium.launch()` werkt zonder opties. Open `file://ROOT/<slug>.html`. Bekijk minstens één screenshot per pagina op 1440 en op 390, en los op wat je ziet.

## Tekst: Nederlands, echt en duidelijk

Lees eerst `/home/user/VAKVORM/.claude/skills/humanizer/SKILL.md` en pas het toe op alle tekst. In het kort:

- Spreek de lezer aan met **u**. Schrijf in gewone spreektaal, zoals een vakman die het uitlegt aan een klant.
- **Geen gedachtestreepjes** (— of –). Gebruik een punt, komma of dubbele punt.
- Geen "niet X, maar Y"-constructies en geen slotzinnen die alleen herhalen wat er al stond.
- Geen opsommingen in drieën als ritmetrucje.
- Geen verkooptaal (uniek, passie, vakmanschap staat centraal, ontzorgen, hoogwaardig, op maat gemaakte oplossingen, droomhuis) en geen holle woorden (cruciaal, essentieel, naadloos).
- Concreet: noem materialen, handelingen, wie wat doet en wat de klant merkt. Wissel korte en lange zinnen af.
- Koppen in zinsopbouw: alleen de eerste letter en namen met een hoofdletter.

## Feiten (alleen deze, verzin geen andere bedrijfsfeiten)

- Nederdam Bouw & Interieur heeft twee vakken: **Nederdam Bouw** (verbouwing, aanbouw en opbouw, badkamers, afbouw) en **Nederdam Interieur** (maatwerkkasten, wandmeubels, complete interieurs).
- Gevestigd in Utrecht. Een eigen werkplaats voor het interieur in Barneveld. Werkt door heel Nederland. **Noem geen andere steden als werkgebied.**
- Het verschil: bouw en werkplaats werken in één planning. De werkplaats maakt het interieur terwijl er nog gebouwd wordt, dus de klant wacht niet op een tweede bedrijf. Eén aanspreekpunt.
- Planning (door de eigenaar bevestigd): inmeten → ontwerp en vergunning (Bouw) en ontwerp interieur → **U: akkoord op het ontwerp** → slopen en bouwen, tegelijk maken in de werkplaats → **U: keuze van materialen en fronten** → afbouw → interieur plaatsen → oplevering → **U: samen alles nalopen**.
- Contactpersoon: **Pouya Ghasemi**. Hij leidt elk project en werkt zelf mee op de bouw. Hij werkt al 23 jaar in het vak (dit is het enige getal dat over hem genoemd mag worden). Foto: img/team/pouya-800.webp (4:5), img/team/pouya-sq-400.webp (vierkant). Mobiel 06 44052905 (`tel:+31644052905`). Bedrijfsnummer 06 42241075, info@nederdambouw.nl, KvK 09180197.
- Nederdam heeft een netwerk van gekwalificeerde vakmensen (bijvoorbeeld installateurs, vloerenleggers, verhuizers). Wat Nederdam niet zelf doet, regelt Nederdam via dat netwerk, en Nederdam is daar ook verantwoordelijk voor. De klant hoeft zelf niemand te zoeken. Noem geen bedrijfsnamen en geen aantallen.
- Intake: drie korte vragen. Binnen 3 werkdagen belt of mailt Pouya. Het eerste gesprek is vrijblijvend.
- Prijs: offerte per onderdeel, vaste prijs voor wat vastligt, stelpost voor open keuzes. Nederdam regelt vergunningen, maakt zelf ontwerp en tekeningen, en bouwt ook naar het ontwerp van een eigen architect. Erkend en verzekerd. Garantie op het werk, met termijn en voorwaarden in de offerte.
- **Niet verzinnen:** prijzen of bedragen, jaartallen, aantallen (jaren ervaring, projecten, medewerkers), keurmerken, certificaten, garantietermijnen, adressen, namen van andere medewerkers, merken van leveranciers. Algemene vakkennis mag wel, zoals hoe een vergunningscheck werkt, wat een stelpost is of wat het verschil is tussen MDF en multiplex. Schrijf dat feitelijk en voorzichtig ("meestal", "vaak").
- De vijf demoprojecten zijn fictief, maar mogen in de mock zonder label staan:
  1. **Open benedenverdieping in een jaren-dertigwoning**, Utrecht. Bouw en interieur, 14 weken. Twee dragende muren eruit, nieuwe pui in de achtergevel, stalen balken in het zicht, lichtstraat boven de eettafel. Wandkast rond de haard en boekenkasten uit de werkplaats, gemaakt terwijl er gestuct werd. Klanten: Marieke en Joost. Slug `project-open-benedenverdieping`. Foto's: hero-voor, hero-na, int-frees.
  2. **Badkamer in een bovenwoning**. Nederdam Bouw. Badkamer op drie hoog, alles via een smal trappenhuis, tegelwerk tot in de nis. Klant: Sandra. Slug `project-badkamer-bovenwoning`. Foto: project-badkamer.
  3. **Kastenwand met werkplek**, appartement. Nederdam Interieur. Een bureau dat je kunt wegwerken. De muur bleek bijna twee centimeter uit het lood te staan, en in de kast zie je daar niets van. Klant: Thomas. Slug `project-kastenwand-werkplek`. Foto: kastenwand.
  4. **Uitbouw met lichtstraat**, rijtjeshuis. Nederdam Bouw. De vergunning duurde langer dan gepland, en de klanten hoorden dat ruim op tijd. Lichtstraat boven de eettafel. Klanten: Fatima en Rob. Slug `project-uitbouw-lichtstraat`. Foto: bouw-uitbouw.
  5. **Inloopkast op zolder**, herenhuis. Nederdam Interieur. Slug `project-inloopkast-zolder`. Nog geen foto.
- Citaten van klanten mogen in de mock (de eigenaar vervangt ze later). Zet onder elk citaat op een projectpagina: `<p><span class="dev">Voorbeeldtekst. Hier komt de beoordeling van de klant.</span></p>`.

## Slugs (voor links)

`index.html` (Vragen staan op `index.html#vragen`), `bouw`, `interieur`, `verbouwing`, `aanbouw-en-opbouw`, `badkamers`, `afbouw`, `maatwerkkasten`, `wandmeubels`, `complete-interieurs`, `projecten`, de vijf projectslugs hierboven, `werkwijze`, `over-ons`, `kennisbank`, `kennisbank-dragende-muur`, `kennisbank-vergunning-aanbouw`, `kennisbank-maatwerk-of-standaard`, `contact`, `aanvraag`, `privacy`, `voorwaarden`, `mijn-nederdam`. Alle links eindigen op `.html`.

## Promptbestand voor de foto's

Schrijf voor elke `{{plh|CODE|...}}` een entry in `ROOT/src/prompts/<groep>.md`, in deze vorm (de stijlregels staan al in het hoofddocument, herhaal ze niet):

```
### B-20 · Aanbouw: nieuwe achtergevel met openslaande deuren
- **Pagina:** aanbouw-en-opbouw.html, kop van de pagina
- **Formaat:** liggend 1536 × 1024 (bijsnijden naar 4:3)
- **Prompt:**
  English prompt for ChatGPT image generation, 60 to 110 words, concrete: room, viewpoint, materials, light, what is in frame, what is not. Dutch house context. No people unless the shot needs hands at work (then: hands only, no faces).
```

Kies het formaat bij de verhouding: liggend 1536 × 1024 voor 3:2, 4:3 en 16:9; staand 1024 × 1536 voor 2:3, 3:4 en 4:5; vierkant 1024 × 1024. Geef elke foto een eigen onderwerp, zodat er geen tien bijna gelijke kamers komen.

## Klaar is

Alle pagina's van je groep zijn gebouwd zonder fouten en hebben op elke breedte geen overflow. De tekst is door de humanizer gegaan. Er staat een promptentry bij elke code. Lever een kort verslag in: welke pagina's je hebt gemaakt, welke codes, welke tekst concept is (voor `docs/content-status.md`) en wat je niet kon oplossen.
