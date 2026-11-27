# Cinematic scored edition — verification

27 November 2026. Local prototype; nothing published.

## Automated checks

`npm run check`: nine tests pass, JavaScript syntax passes, all local HTML/CSS and deferred asset references resolve, no duplicate ids. Tests cover twelve additional unique artwork files, alternating entrances, deferred score loading, ten chapters totaling 240 seconds, time/position round trips at four viewport heights, and invalid durations. `npm run build` produces the portable edition (9.32 MiB).

## Browser verification

Connected Chromium browser, including phone portrait views at 390px CSS width and a narrower 325px view. Opening, 1857 rider/home, 1930 procession, republic, lunar chapter and epilogue inspected. No horizontal overflow in checked views. All twelve additions also visually inspected in the artwork gallery.

GSAP 3.15.1 initializes and artwork enters from both sides. Republic document and heading alpha no longer compete with the artwork controller; latest portable check showed both new images loaded, their alpha at 1, and document alpha at 0 after the reveal. Image readiness gates prevent blank sliding panels on late downloads. Reduced motion moves all additions into static reading galleries and disables automatic playback.

Original 240-second MP3 loads only on activation in the split source. Music start, mute, pause/resume and late-chapter first activation checked. DOM transport event diagnostics confirmed score playback and seeking: late start at story 1:02 sought to approximately 62 seconds, resumed score 72.71 seconds matched story 1:12. Portable version activated its embedded audio successfully with duration 240 and playing state.

A complete scored guided run reached the invitation and stopped; zero failed images and no console warnings/errors. A later tool/viewport restoration left the document position short of the end despite completed audio, so this observation alone is not evidence of exact final scroll alignment. A separate uninterrupted epilogue recheck stopped with distance from document end 0. The timer initially rounded the final fractional pixel to 3:59; final rendering now recognizes the end boundary. Latest portable check: 4:00 / 4:00, distance from end 0, zero failed images.

Previous mobile edition checks also exercised event details, chapter navigation, pause on input, resize preservation, and browser fullscreen refusal handling. Successful fullscreen remains browser-dependent.

## Audio and payload

Score is original synthesized music, no third-party samples. MP3: 240 seconds, stereo, 112 kb/s, 3,361,057 bytes. Measured integrated loudness -18.89 LUFS, true peak -7.21 dBTP. Transport and signal levels were verified; this does not substitute for listening on speakers/headphones.

Twenty unique generated illustrations total. Split source defers later images and music; portable edition embeds phone art, four font families, code and score. Main source remains the preferred eventual hosted edition. File size is not a measured performance score.

## Remaining limits

Real iOS Safari, Android Chrome, WhatsApp browsers, touch scrolling, slow networks, low-memory phones, screen readers, text enlargement, long-run battery use and listening/mix review remain unverified. No Lighthouse or field performance score was measured. Do not claim 100% mobile optimization or award recognition.

All school identity, date, schedule, venue, food, access, contact and RSVP details remain clearly labeled placeholders. Historical imagery is interpretive, not documentary. School editorial review is required before official use. No deployment or external sending occurred.

## Scenic refinement checks — 27 November 2026

Live Shopify reference visually inspected at desktop and 390×844. Some product demonstration media was unavailable; no claim of reviewing every animation.

Updated source rendered nine decorative scenic layers with GSAP initialized and no console warnings/errors. Desktop and 390×844 opening inspected. 1947 seam changes opacity/drawing progress with scroll; late dawn artwork and text inspected. At 320×568, entry controls initially wrapped into the caption. Corrected narrow actions to stay on one row. Latest portable browser measurements: 320px width, no horizontal overflow, action bottom approximately 426px during entrance versus caption top 439.5px, controls top 504px. Source/portable retain 240-second duration. Original music activated and advanced to 30.08s while story displayed 0:29; pause worked. Solar layer transform changed with the scroll clock. This pass did not repeat the entire four-minute run because duration/transport logic was unchanged.

Reduced motion verified: decorative layer display none, auto-scroll disabled, dawn memory sequence reparented to static section, no horizontal overflow. Release query keys prevent stale runtime/CSS combinations when revisiting the local split source; the portable build strips keys and embeds the canonical files. Automated nine tests and asset checks pass. Updated portable edition approximately 9.33 MiB. Real-device performance and audio mix limitations above still apply.

## REA workflow editorial pass

The REA skill was applied as an evidence-led browser/source workflow. Its CLI diagnostic refused the installed Node release; no REA engine analysis is claimed. See INVESTIGATION.md for the observed baseline and revised values. Text/image/caption competition corrected in cloth and Salt March; 1857 has a return to narration; 1947 has discrete grief, opening, reading and hope beats. Portable and split source examined at 390px; 320px scene inspected; reduced-motion captions/text remain fully visible. No console errors/warnings observed. Physical-device and audio-mix limitations remain.

Final reverse-scroll recheck found and corrected custom-property initialization: at progress 0 the 1857 title now returns to alpha 1 and narrative to alpha 0. Corrected initial values cover all shared GSAP/native opacity channels. Updated board inspected. Final source/portable release 3.2.1.

## Layered theatre edition v4 — current verification

Original generated layer derivatives: sky plate, alpha gateway and refined alpha 1857 figures. Each was inspected before use. Compressed source/phone variants retain the generated alpha. The two additional hero phone planes total 160,608 bytes; the fallback hero remains visible until both layers report a successful load. This fallback condition is source-reviewed; an intentional network failure was not simulated.

`npm run check` passes thirteen tests and syntax/asset checks. New tests cover finite ordered camera tracks, deterministic forward/reverse interpolation and clamping, monotonic/reversible aperture geometry clearing all four corners, and capability selection for fine-pointer, touch, data-saving, low-memory and reduced-motion conditions. No actual-device speed claim follows from those tests.

Browser: desktop source initialized camera tier depth, both hero planes loaded, original fallback alpha 0 / layered composition alpha 1; no console errors. 390×844 source and portable opening inspected with no horizontal overflow. At the 1947 reveal, progress .4879 produced a visible aperture and edge alpha .7115, with narrative alpha 0. The dark ink opens onto the dawn before the reading beat. 1942 chapter corrected from paper to Carmine behind ivory type; browser measured rgb(134,63,49) background and rgb(241,234,216) type, narrative alpha 1. Previously documented flat-pair contrast 6.32:1 applies.

Reduced motion verified in browser: camera tier still, aperture display none, auto-scroll disabled, no horizontal overflow; full static narrative remains exposed. Touch/data-saving/low-memory tier selection is unit-tested, not physical-phone verified. Fine-pointer movement is bounded in source but was not independently exercised by a hover test.

Full portable scored run started from the hero. At 0:30 / 4:00, audio transport position 30.51s, state playing, zero failed artwork, later images still deferred. Completion and smallest-phone checks will be recorded below. No audio mix/listening claim is made.

Mid-film check: 2:17 / 4:00 with score position 137.29s, no failed images and no console warnings/errors. Later check at 3:44 / 4:00 showed score 224.42s and zero failed images. No scrolling, navigation or viewport changes were made during this continuous run.

Complete continuous portable run: 4:00 / 4:00, audio transport 240.00s and paused, automatic scrolling false, distance from document end 0, zero failed images, no remaining deferred images and no console warnings/errors. At 320px, layered composition alpha 1, both hero planes ready, no horizontal overflow; action bottom 365.15px versus caption top 387.5px. Updated board inspected. Desktop inspection exposed a small CTA/caption overlap, so desktop hero copy moved from 26% to 22% from the top; this final layout-only correction is rechecked below. It does not change scene time or music transport.

Final desktop layout recheck: action bottom 542.52px, caption top 552px, no horizontal overflow. Version 4.0.1 contains the verified spacing correction. Real iOS/Android/WhatsApp devices, memory/battery/network performance, actual fine-pointer response and speaker/headphone listening remain unverified.
