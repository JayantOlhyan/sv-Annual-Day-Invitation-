# Bharat — expanded mobile invitation

Ten illustrated chapters, twenty original AI-generated artworks and a two-minute guided film with an original score. The shareable invitation is hosted on Netlify at https://sv-co-ed-dichaon-kalan.netlify.app/.

## Open the invitation

Open **dist/Bharat.html** in your browser. It is a 7.33 MiB portable edition with embedded phone-resolution artwork, fonts, code and original score. It needs JavaScript for the interactive artwork. No installation or internet connection is required for the story. Keep the project folder for the linked credits and design board.

For development, run `npm start` in this folder and open http://localhost:4174/. Python 3 is required; npm only provides the shortcut. Alternatively run `python3 -m http.server 4174 --bind 127.0.0.1 --directory dist`. Stop with Ctrl+C.

## The phone-first source

`dist/index.html` is the preferred edition for hosting: it loads only the opening and nearby art, uses 800–900px mobile derivatives through responsive pictures, serves compressed local fonts, and defers later chapters. Desktop browsers use the larger artwork. Do not host the single portable file if minimum initial transfer is the priority.

The two-minute film starts automatically on a fresh visit. It yields during swipes and resumes after scrolling settles. Dialogs pause the film until they close. Music starts automatically when permitted, or on the first tap when the browser requires one. The sound control keeps an explicit mute preference. Reduced motion opens the static illustrated story. Event details remain accessible from the header.

## Story and files

- Prologue, 1857, swadeshi/1905 onwards, Salt March/1930, Quit India/1942, independence/1947, nation-building/1950 onwards, lunar exploration/2023, the present and invitation epilogue.
- `dist/index.html`: narrative and event details.
- `dist/styles.css` and `dist/mobile.css`: the original identity and expanded portrait compositions.
- `dist/story.js`: interactions, progressive artwork loading, motion and original sound.
- `dist/timeline.js`: shared, tested playback mapping between time and scroll position.
- `DESIGN.md`, `dist/design/brand-board.html`, `ASSETS.md`, `QA.md`: decisions, board, provenance and verification.

Run `npm run check` for JavaScript syntax, twenty-three playback, artwork, audio and camera tests and asset/anchor checks. Run `npm run build` to refresh the portable file after editing canonical source. The build uses only standard Python libraries and produces reproducible output. Responsive image and font derivatives are already bundled; no image/font tools are needed to run or build the site.

## Before official use

Confirm school identity, date, venue, arrival time, programme, food/dietary information, entry/accessibility details, contact and RSVP. Update the event panel and epilogue together. No fake map, form submission or calendar date is included. Illustrations are artistic interpretations, not archival records; the constitutional leaf is explicitly an editorial interpretation. History/copy and generated imagery need the school’s editorial review.

Real iOS/Android/WhatsApp testing, actual low-bandwidth performance and successful fullscreen in a regular browser remain to be verified. “100% optimized” is not claimed without those checks. No award recognition is claimed. The score is original synthesized music; real-device/headphone mix review is still required.


## New cinematic source

`dist/cinema.js` uses vendored GSAP timelines to bring twelve new illustrations from alternating sides without replacing native scrolling. `dist/cinema.css` defines the layered images, era typography and static reduced-motion galleries. `cinema-scenes.json` records the shot placements; `cinema-artwork.json` contains every new image prompt and original path. `music-source/compose_score.py` reproduces the original score (NumPy/SciPy needed only to re-render audio, never to run the site). `dist/design/artwork-gallery.html` shows all twelve additions.

Four type families have specific roles: Cormorant Garamond narrative/display, Archivo Black protest print, Caveat handwritten captions, DM Sans interface. The split source requests the score when guided playback starts and honours saved mute preferences. The portable file intentionally embeds everything and is larger; use the split source for eventual hosting.

## Scenic depth refinement

`dist/stagecraft.js` and `dist/stagecraft.css` add original environmental drawings, a brief title entrance, paper boundaries and scroll-linked depth. The live Shopify Winter 2026 Editions page informed layered composition and transitions; its artwork and code are not included. All environmental movement freezes with scrolling and is removed in reduced motion. No new animation library was added.

Editorial pass v3.2 separates narration, illustration and handwritten caption beats, with revised 1857 and 1947 pacing. INVESTIGATION.md records the REA skill workflow, browser evidence and engine limitation.

## Layered theatre edition v4

The opening now uses a separate engraved sky plate and transparent gateway, with independent camera tracks. The cleaned 1857 foreground moves independently from its architecture. A deterministic organic ink aperture replaces the sliding panels at midnight. `dist/scene-camera.js` contains original camera keyframes, capability tiers and aperture geometry; `dist/scene-camera.css` composes the layers. Fine-pointer depth is bounded; touch/data-saving/low-memory uses less movement; reduced motion stays still. No new runtime library was introduced. The original hero remains visible until both new planes load. Layer prompts/provenance: camera-artwork-v4.json. Full real-device testing remains outstanding.

## Phone reliability and video production preparation v4.1

`dist/landscape.css` composes short landscape phones without clipping the opening controls. Audio respects delayed pause/background intent, keyboard Space toggles playback correctly, and artwork fallback records repeated failure. The generated portable edition includes these fixes.

The Delhi opening and 1857 rider use silent video cues. Four scenes retain illustrated motion while their exports are pending. The [shot board](dist/design/video-storyboard.html), [shot briefs](VIDEO-PLAN.md), and [playback architecture](VIDEO-ARCHITECTURE.md) document the direction and safeguards.
