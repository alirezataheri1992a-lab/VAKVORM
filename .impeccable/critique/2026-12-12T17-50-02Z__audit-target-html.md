---
target: Homepage-ontwerp, volledige audit met alle skills
total_score: 16
max_score: 28
na_heuristics: 7,9,10
p0_count: 0
p1_count: 4
target_identity: "file:/tmp/claude-0/s/909455701915/scratchpad/home/audit-target.html"
target_fingerprint: "sha256:e7da3f11cb45d21cb07350bb9a3842d6867480d7a3bb80005cd44584d641f14b"
target_path: /tmp/claude-0/s/909455701915/scratchpad/home/audit-target.html
timestamp: 2026-12-12T17-50-02Z
slug: audit-target-html
---
# Critique: homepage design (full audit, all skills)
Method: dual-agent (A: design review · B: detector + overlay) plus design-taste-frontend review, motion audit (improve-animations / emil-design-eng / animate / remove-animations), rule audits (Vercel Web Interface Guidelines, ui-ux-pro-max, landing-page-conversion-audit) and reference research (12 live sites).

Score 16/28 (57%, Acceptable) on 7 heuristics; n/a 7, 9, 10. H1 3 · H2 2 · H3 2 · H4 2 · H5 3 · H6 2 · H8 2. Cognitive load: 4/8 fail.
AI resemblance: 6/10 (Impeccable A), 5/10 (taste). Taste critique 6.6 → capped 6.0.

Specificity: the hero idea (same room before/after, steel beam as seam) and bronze/olive coding are Nederdam's; below the hero the execution is template (three 5/7 splits, Framer big-type hover tab list with progress band, twin gradient-fade cards with hover video, four-label werkwijze strip with hairlines, sitemap footer, a scroll-scrubbed rise on every block).

Detector: CLI 5 warnings (cramped-padding hero, buried-raster x3 = inactive phase images, cream-palette = brand paper); overlay adds one real straggler ("project." in hero lead at 1440). Structural slop is invisible to the detector.

Priority issues:
1. [P1] Scroll story: hero pinned ~1.6 screens, wipe resolves in ~400px then a dead notch, dim + text fade + sheet; ~20 scroll-linked reveals leave content half-drawn and un-build on scroll up (brand doc says no pinning). Fix: remove pin and all scroll-linked motion; draggable slider; one time-based reveal at most (quieter → animate)
2. [P1] Phase selector is the clearest slop, duplicates werkwijze, collides "Bouw/Interieur", hover-switching, contradicts "client chooses scope". Fix: one scope section — inmeten and oplevering always, the rest by choice, one sentence each (distill)
3. [P1] Buyers' jobs never named (aanbouw, badkamer, nieuwbouw only in alt text); discipline panels are twin template cards with gradient fades, 4x logo, hover video, muddy mobile photos. Fix: two named halves with services as links, lockup once legible (clarify)
4. [P1] Focus ring invisible on .panel (clip-path from panel-in). Fix: drop clip animation (harden)
5. [P2] Hero structure: small portrait frame, void, orphans ("tot" at 1280, "project." at 1440), covered text; mobile hero taller than screen. Fix: full-width draggable slider, headline band (layout)
6. [P2] 760–1180 px uses the phone layout; 320 px header overflow; Escape in menu jumps scroll; Shift+Tab skips hidden hero links (adapt/harden)
7. [P2] No proof and no closing ask: nothing says what happens after "Start uw project", no trust near the CTA, service area only in footer, project block is a placeholder (hidden in production). Fix: line under CTA, facts in sentences, closing band with named contact (clarify)
8. [P3] Sameness and finish: three 5/7 splits, hairlines, grey running text, sitemap footer, header "Bel" + bar "Bellen" together, desktop/mobile nav mismatch (polish)

References: Obumex, Garde Hvalsøe, Henrybuilt, Plain English, deVOL, Holte, Eginstill, Piet Boon, Norm, Gelderse Bouwmeesters, Frbouw (anti-pattern).
