# REA workflow application — cinematic invitation

Scope: improve the invitation’s focus and transition pacing using the user-selected REA skill. This is a browser/source investigation, not a completed REA engine scan.

## Checklist and evidence ledger

| Question | Evidence | Finding | Status |
|---|---|---|---|
| Can the REA engine run here? | R01: official `rea-agents@latest doctor` returned Node 25.2.1 unsupported; no connected REA MCP tools | Engine unavailable without a runtime change; no setup or system runtime modification performed | Answered |
| What competes for attention? | B01: 390px browser, cloth scene progress .8139; copy/frame/caption opacity each 1; screenshot shows narration crossing market figures | Main narration never yielded to artwork | Answered |
| What permits that overlap? | S01: cinema.js only faded notes in threads and recoloured voices copy, while main copy retained opacity 1 | Missing editorial exit beat | Answered |
| How should it change? | D01: independent narration, image, caption beats; 1857 rider returns to narrative; 1947 grief → opening → independence → hope | Original reconstruction/design choice, not a claim about Shopify internals | Implemented and checked at 390px |
| Does the revised version preserve phone access and reduced motion? | B02–B05 below; physical device and audio mix checks remain | Real physical phone testing remains outside available evidence | Partially answered |

REA instruction source: local reverse-engineer-anything skill; repository https://github.com/morluto/rea. Browser observation uses the host’s supported browser tool. B/S/R identifiers above are local ledger labels, not fabricated REA Evidence IDs. No Shopify source or artwork was extracted/copied. Earlier live reference observations remain in DESIGN.md. This pass’s aim is clarity of the existing original story.

## Verification observations

- B02, revised cloth scene at progress .8139: copy alpha 0; artwork/caption alpha 1; no horizontal overflow. Same scene/progress as baseline B01. Screenshot shows unobstructed market subjects.
- B03, 1947 at .4879: independence copy/caption alpha 0, displacement alpha .0072; the torn opening is the focal point. At .6537 independence copy alpha 1 and family alpha 0. Later family alpha .9997, caption .9645, independence copy alpha 0.
- B04, reduced motion: family caption and independence text alpha 1, auto-scroll disabled, no horizontal overflow.
- B05, 1857 at .5915: narrative alpha 1; rider/home/intro alpha 0. This confirms a dedicated reading interval after the rider.

These values are browser observations at sampled positions, not proof about every intermediate frame or physical-device performance. A full four-minute replay was not repeated for this editorial timing-only pass. Original score/runtime/transport are unchanged. Nine existing automated tests and asset/anchor checks pass; the visual claims above come from browser checks, not those tests.

- B06: backward scroll initially left the 1857 title alpha 0 at progress 0. Source trace found uninitialized --cinema-alpha custom properties; GSAP inferred a zero start instead of the CSS opacity fallback. Explicit starting values now initialize every shared alpha channel. Fresh portable forward/backward recheck: progress 0, title alpha 1, narrative alpha 0; screenshot confirms the complete 1857 title restored. This also gives the existing republic/prompt channels an explicit reversible starting value.
