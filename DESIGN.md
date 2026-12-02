## Subtle JAYANT Moments credit — 2 December 2026

Add a 12px, centered Designed by JAYANT Moments credit below the invitation's return link and at the bottom of the event dialog. Hindi translates the label to डिज़ाइन: while preserving JAYANT Moments. A fine divider and quiet inherited color fit the existing print design. At 320×568 the credit ends at 457px, above the dock at 496px, with no horizontal overflow. The organiser supplied http://jayant-moments.in/ as the only destination. Both credits use that exact URL in the same tab. The live site could not be inspected because browser access was blocked. Existing local JAYANT Moments brand-kit assets supply the JM monogram and Lora wordmark, outlined in SVG so the original typography does not depend on extra fonts. Use plum on invitation paper and white in the ink event panel; 32px symbol, 180px wordmark and a 44px minimum link target. The brand name remains unchanged in Hindi. No alternative contact links are added. All 23 checks and portable build pass for the credit text.

## Music enabled at each visit — 1 December 2026

The organiser requests sound on by default. Every page load now begins with music preferred; a stored mute from an earlier visit no longer suppresses the initial playback attempt. Explicit mute still stops music and prevents gesture-based restarts for the current visit. The existing automatic attempt, trusted-tap fallback, pause cancellation and background-tab handling remain in place. Browser autoplay restrictions still apply; do not label blocked playback as audible. This supersedes the earlier cross-visit mute persistence decision.

## Protect authored language from automatic translation — 30 November 2026

The mobile screenshot shows an externally translated header (“anniversary invitation”) and other rephrased English that is absent from authored copy. Declare `translate="no"`, the `notranslate` class and the Google no-translation metadata so browser translation does not replace the curated bilingual text. The built-in language switch remains the language authority. It explicitly restores the header to Annual Day Invitation / वार्षिक दिवस का निमंत्रण each time language is applied. Hindi Annual Day wording now uses वार्षिक दिवस throughout the translation dictionary and social titles. This supersedes earlier वार्षिकोत्सव header wording. Cache keys updated; both editions rebuilt. External translation tools that ignore these standard hints cannot be guaranteed.

## Shared-link poster — 30 November 2026

Use the organiser-supplied Bharat Annual Day Paper-Cut Poster as the social link preview. `dist/assets/annual-day-share-poster.jpg` is a JPEG conversion of the complete 1024×1536 supplied PNG, with no crop or compositional edits. The poster explicitly supplies 5 December 2026 at 10:00 AM. Static Open Graph and Twitter card tags reference its absolute public Netlify URL, so previews do not depend on JavaScript. Platforms control the preview crop and may cache earlier cards.

## Screenshot-confirmed guest hierarchy — 30 November 2026

The organiser's invitation screenshot supersedes earlier guest wording. Chief Guest: Mrs. Neelam Pahalwan, MLA Najafgarh. Distinguished Guests: Mr. B. P. Kunjan, DDE District SW B-II; Mrs. Ravinder Kaur, (DDE Zone-22). Guest of Honour: Dr. Kulwant Kaushik, OSD; Mrs. Ritu Devi, SPE. From: Principal, Vice Principal; Staff Members, SMC Members & Students. Preserve prefixes, initials, Roman numerals and designation abbreviations; Hindi translates the labels and transliterates names. No extra principal name or RSVP label is inserted into this block.

Both invitation and event panel use the same hierarchy: prominent chief guest, three equally treated guest groups, then the hosts. Retain the existing ink/ivory/saffron design; the screenshot supplies the content hierarchy, not a floral redesign. Guest groups stack on phones. Header label is Annual Day Invitation / वार्षिकोत्सव का निमंत्रण, with wrapping to keep the language switch and event button accessible at 320px.

## Bilingual phone reading — 30 November 2026

Theme supplied by organiser: **आज़ादी से विकसित भारत का सफर** (Azadi se Viksit Bharat ka Safar). Hindi is the fresh-visit default; a 44px language switch in the masthead selects English and persists the choice locally. Existing indigo #101f29, ivory #f1ead8, saffron #e8aa61, original illustration, score and playback controls remain canonical.

The principal readability failure was narrative fade timing coupled to image/caption entrances. `reading.css` provides a stable, selectable chapter heading and summary above the art on phones, independent of loading, fades and scrolling. Original cinematic text remains available on desktop and in reduced-motion reading; a fallback summary covers desktop animation gaps. The eight summaries retain the historical milestones, including the grief of Partition. At 320px, text is 16px with 1.6 line height; headings start at 24px. Wide short screens use a left reading column, leaving the right illustration visible. Reading containers have bounded overflow only for unusually short viewports or enlarged text. No empty placeholder text blocks are added.

Hindi uses the device's Devanagari family (Kohinoor Devanagari, Nirmala UI, Mangal, sans-serif); do not use Latin display fonts with missing Hindi glyphs. English retains existing local font assets. No translation service, new dependency or font network request. Ivory on ink has approximately 14:1 contrast; the reading scrim is nearly opaque ink. Event lists stack their labels above values on phones. Maintain 44px controls and safe areas.

Chief guests supplied: Budheshwar Prasad Kunjan (DDE, District), Ravinder Kaur (DDE, Zone), and local MLA. Existing organiser-supplied MLA name Neelam Krishan Pahalwan is retained. Principal: Pooja Gupta. Existing date and campus remain; programme times are not invented. `dist/language.js` owns translations and `BharatLanguage.t` handles changing playback labels. Build includes both new assets in the portable edition.

Validation: see QA.md for current viewport evidence. No deployment or physical-device claim is implied.

# Bharat — a story still being written

## Playback defaults and compact reading — 29 November 2026

Auto-scroll is on for fresh story visits. It yields during manual scrolling and resumes when the viewport settles. Readers can pause explicitly or use reduced motion for a static layout. Event and chapter panels pause the story while open. Music is attempted automatically where browser policy allows it. A trusted tap starts it if the browser requires one. An explicit mute choice persists across visits.

On compact screens, the 1942 text fades before the press caption enters, the 1947 ink aperture leaves the engraving visible, and the republic document gets time to read before the desk illustration. The second field illustration remains in reduced-motion reading. The control dock and dialogs fit narrow portrait and short landscape layouts. The 120-second cut adds Sabarmati Ashram and Dandi, Sriharikota, and a direct connection from the story to Annual Day in Dichaon Kalan.

## Salt March framing and pacing — 29 November 2026

In portrait viewports up to 900px, Gandhi’s face anchors the center of the 1930 engraving. The editorial copy sits above the figure, with extra clearance on short phones. The large decorative year yields to the year in the copy. Wide layouts retain their horizontal composition.

Hold the procession through 54% of the pinned section. Use one full-stage dissolve to the salt detail over the next 27%, then hold it through the exit. The second procession remains in reduced-motion reading. The chapter still lasts 12 seconds within the 120-second guided film.

## Delhi opening footage — 29 November 2026

The finished Delhi opening clip can dissolve over the existing layered engraving during guided playback. The viewport is filled on portrait phones and feathered into the existing artwork on wider screens. Existing HTML typography and event access stay above the footage. The reel plays silently, once per visit to the scene. The scene cue also supports a matching illustration when video is unavailable, reduced motion is selected or data saving is enabled.

The Delhi opening and 1857 rider are available. Swadeshi, the two 1947 clips and the closing curtain retain their original illustrations and scroll motion until their generated footage is available. The guided edit still lasts 120 seconds.

## 1857 rider transition — 29 November 2026

The 1857 chapter opens on the three figures and gives the context copy its own beat. At 44–69% of the pinned scene, one full-stage dissolve brings in the rider. Keep her on screen through the handoff to Swadeshi. The empty doorway is available in static reading. The rider’s portrait fills the phone composition and feathers into the indigo field on wider screens. Its caption stays separate from the artwork.

Guided playback can use the silent local clip once, with no loop. Its first frame doubles as the poster so loading, manual scrolling and reduced-motion reading share the same crop. The video starts only during the guided chapter and pauses with it. There is no media request in manual reading, reduced motion or browser data-saving mode. Keep the overall film at 120 seconds.

## Two-minute guided film — 29 November 2026

A fresh visit starts the film silently. Pause is immediately available in the floating dock, and the hero offers Enable music. Manual navigation and backgrounding stop playback. Chapter links land in manual mode, and reduced motion opens into static reading. The ten scene budgets are 8, 14, 10, 12, 8, 20, 15, 10, 10 and 13 seconds.

The opening text is readable immediately and settles over less than a second. Alternating picture entrances move about a quarter of the stage width while fading in; the underlying ink artwork stays visible. Scroll velocity carries through chapter boundaries and eases to a stop at the invitation. The recomposed 120-second score keeps the sparse 1947 passage before dawn. Existing still artwork and layered motion supply every chapter while separate video production continues.

## Softer controls — 29 November 2026

The user explicitly requested gentler corners and a friendlier footer. This supersedes the earlier square-control direction. Keep artwork, print texture, four font families and palette. Use a compact floating 64px playback bar (60px on phones, 56px in short landscape), 32px outer radius, 44px minimum button targets, quiet rounded button states and an inset progress line. The dock sits 12px from the phone edges/bottom with safe-area protection, rather than spanning edge to edge. Desktop maximum width 720px. Native fullscreen remains icon-only with an accessible label. Initial automatic playback label is now Play; Pause and Resume remain explicit. Music and chapter controls retain their names.

Event and chapter panels use a 24px radius, circular close controls, 14px chapter rows and quieter separators. Hero play, event shortcut and invitation actions use pill outlines. Backgrounds stay opaque ink, without an added blur layer or new motion loop. Active playback uses ivory/ink, active music saffron; labels remain the state signal. Focus rings and reduced motion stay available. dist/comfort.css is loaded last and bundled by the portable builder. The visual direction board shows the revised control treatment.


## Confirmed invitation content — 29 November 2026

The organiser supplied school identity, 5 December at 10 a.m., VIP guest Neelam Krishan Pahalwan, and RSVP groups: staff, SMC members and students. Use the Directorate of Education’s spelling: Government Co-ed Sarvodaya Vidyalaya, Dichaon Kalan (school ID 1822262). Venue is the school campus, Dichaon Kalan, New Delhi; the map links to the directory coordinates 28.636830, 76.992778. The Assembly directory verifies Neelam Pahalwan as MLA for Najafgarh; the display name preserves the organiser’s supplied Krishan. Date year was not supplied and is not invented. The performance schedule is the only event placeholder retained. Food information is removed. RSVP names identify the groups supplied by the organiser; no unprovided phone, email or submission service is invented.

The event dialog and epilogue agree. Replace evening-specific language with a daytime celebration, replace obsolete all-details-unconfirmed text, retain the existing indigo/ivory type hierarchy, and provide a 44px map link without loading an embedded map. Release 4.1.1 passes 21 checks; event dialog inspected at 390×844 and 320×568 with no horizontal overflow. At 320px it scrolls and keeps its 44px close control. Canonical source and generated portable edition are rebuilt together.

School source: https://edudel.nic.in/mis/eis/frmSchoolList.aspx?type=8v6AC39%2Fz0ySjVIkvfDJzvxkdDvmSsz7pgALKMjL3UI%3D
MLA source: https://delhiassembly.delhi.gov.in/sites/default/files/2026-09/list_of_member.pdf


## Original video and remaining shots — 29 November 2026

The opening and rider play in guided mode. Swadeshi, Partition, independence dawn and the closing curtain retain illustrated motion while their footage is pending. [Shot briefs](VIDEO-PLAN.md), the [visual shot board](dist/design/video-storyboard.html) and the [playback architecture](VIDEO-ARCHITECTURE.md) describe the remaining work.

## Phone reliability and landscape composition — 29 November 2026

Version 4.1 adds a compact wide composition for landscape phone viewports below 500px tall. The previous 540–570px stage minimum clipped the opening actions behind the fixed controls. A viewport-height stage, 60px masthead, 52px control strip plus safe-area inset, smaller editorial type and quieter secondary ornament keep each reading beat above controls. Additional compression below 360px height preserves 44px touch actions. The portrait identity and reduced-motion reading layout remain unchanged. Source: dist/landscape.css, loaded after scene-camera.css and included in the generated portable edition.

Artwork error handling now survives the fallback retry, and delayed audio requests respect a later pause or hidden tab. Keyboard Space on a button performs one native click rather than pause-then-restart; text and range controls retain editing keys. These are playback corrections, not extra decorative motion. The portable builder sorts asset keys for reproducible output. Browser dimensions and measured control clearance are recorded in QA.md; physical device and audio-listening limits remain.

Proposed identity, 26 November 2026. Local Annual Day invitation prototype; school name, date, venue, programme, meals and RSVP details are unconfirmed. The title is a creative proposal. No school emblem or institutional affiliation is implied.

## Direction

An illustrated theatre of memory, moving from midnight indigo engraving through ivory protest print to the colour of independence and a night sky of possibility. The biggest risk is spectacle overwhelming both history and practical invitation information. Keep event details persistent, text sparse and readable, and acknowledge Partition alongside freedom.

Primary reference: https://www.sbs.com.au/theboat/ — live entry, storm sequence, oversized brush title, environmental layers, scroll pacing and small narrative text inspected. Adopt scene-led motion, negative space and optional audio; copy neither artwork, writing nor source. Reference rendered with clipping in the narrow browser viewport; do not reproduce that. https://zzstudio.design/projects/aesthetic-origins — live typography/palette and application imagery inspected as a documentation model only.

## Typography

Local Cormorant Garamond Regular and Italic (Google Fonts, SIL Open Font License): expressive display, 400; headings 56–180px desktop / 48–88px mobile, .88–1.02 line height, -.035em tracking. Narrative body 24–30px desktop / 22–26px mobile, 1.4 line height. Local DM Sans Regular (Google Fonts, OFL): interface/body, 14–16px; persistent micro-controls 13px desktop, 12px mobile, 11px at 320px, line height 1.5, restrained tracking. Georgia and system sans fallbacks. No remote font calls. Text stays real selectable HTML, not embedded in artwork. No fake Hindi lettering; multilingual content requires editorial input.

## Palette

| Token | HEX | Role |
|---|---|---|
| Ink | #101f29 | Opening, persistent chrome, text on paper |
| Paper | #f1ead8 | Text on ink, protest chapter, invitation |
| Saffron | #e8aa61 | Date accents, active progress, primary action |
| Patina | #9db6b6 | Secondary text on ink |
| Forest | #304e46 | Post-independence pigment |
| Carmine | #863f31 | Print annotation on paper |

Text is backed by a dark scrim on busy imagery. Measured contrast: Paper/Ink 14.00:1; Saffron/Ink 8.28:1; Patina/Ink 7.84:1; Carmine/Paper 6.32:1; Paper/Forest 7.60:1. These are flat token pairs, not a whole-page accessibility certification. Viewport evidence is recorded in QA.md. No low-opacity body copy. State always includes a label/icon, never colour alone.

## Composition

Edge-to-edge scenes; asymmetrical title at left and architecture at right. Desktop 7vw gutters, 36rem maximum narrative measure. Mobile 24px gutters, art deliberately cropped toward the subject, text on a strong ink scrim. Spacing: 4/8/12/16/24/32/48/64/96px. No card grid or rounded page frame. The compact floating playback bar now uses a soft rounded outline at the user’s request. Buttons minimum 44px hit area; unobtrusive text controls on a small ink background. Hairlines only for chapter navigation and actual programme rows. Dialog 42rem max width, mobile full width with 16px outer margin. Focus ring saffron on ink, ink on paper.

## Artwork and provenance

Five original AI-generated raster illustrations: 1857 foreground people; Delhi gateway; 1930 procession; independence dawn; student and scientific horizon. Illustrative reconstructions, never presented as historical records. Prompts recorded in ASSETS.md. No SBS assets/code, third-party music or archival recordings. Original synthesized wind, low harmonic bed, paper rustle and transition tones use Web Audio; start only by explicit sound activation. Font licences bundled. No school logo supplied.

## Interactions

Native document scrolling; sticky scene canvases and transform/opacity layers controlled by one passive scroll listener and requestAnimationFrame. No scroll hijacking. Intro link jumps to 1857. Chapter drawer provides direct scene links and current location. Immediate event dialog, Escape/backdrop close, native focus trapping/restoration. Fullscreen offered only if browser supports it; failures reported. Auto-scroll is opt-in, pause/resume, stops on user scroll input, navigation, dialog, hidden tab and story end. Sound is off by default, has volume control, suspends on hidden tabs. Motion preference follows the OS, with an additional explicit reduced-motion control; reduced mode disables parallax/tearing and auto-scroll and uses shorter static scenes. No flashing effects. Content remains readable without JavaScript.

## Board and implementation

Board: [design/brand-board.html](dist/design/brand-board.html), showing palette, actual local fonts, controls, desktop/mobile compositions and artwork. Site: dist/index.html, tokens/styles in dist/styles.css, interaction state in dist/story.js. Dependency-free static site, no authentication, database, backend or analytics. Event placeholders live in semantic HTML in both event dialog and epilogue; populate together when approved.

## Open decisions

School identity, invitation wording, language requirements, actual programme, dates/times, venue/map, food/allergens, accessibility/contact and RSVP method require school confirmation. No fabricated calendar download or map link. Historical narrative is abbreviated and requires school editorial review. Award quality is an aspiration, not verified recognition. Device audio/fullscreen support needs real iOS/Android testing.


## Mobile film expansion — 27 November 2026

User requested more visual detail, a longer story and phone-first execution. Preserve the selected identity; expand it rather than replace it. Canonical project destination: the user’s Annual Day Invitation/Invitation code folder. Workspace bharat-mobile is the working staging copy.

Ten scenes: prologue (10s), 1857 (23s), swadeshi/1905 onwards (17s), Salt March/1930 (20s), Quit India/1942 (13s), independence/1947 (28s), nation-building/1950 onwards (22s), lunar exploration/2023 (17s), present/future students (16s), invitation (14s). Total guided time 180s, independent of viewport height; manual scroll remains unconstrained. The 1942 title is editorial language, not a fabricated quotation. The 1950 paper is explicitly an editorial interpretation, not an archive facsimile.

Three new portrait engravings: spinning cotton; classroom, agriculture and dam; lunar robotic mission. Eight original assets total. Desktop and 900px-wide mobile artwork derivatives use responsive pictures. Only opening artwork and nearby scenes are loaded at entry; later scenes load using IntersectionObserver. Font files are locally compressed WOFF. The independence monochrome-to-colour treatment crossfades two image layers with a static grayscale filter, rather than changing a filter every scroll frame. No continuously animated particle canvas or device sensors.

mobile.css extends the original styles without replacing the palette and typographic identity. Smallest tested layout target 320px width. Persistent controls maintain 44px hit height and safe-area inset; date remains in Chapters on small screens. Higher-density details include drawn cotton threads, period broadside type, an editorial constitutional leaf, landscape labels, a lunar targeting annotation, and original chapter sound cues.

Split index.html is the network-efficient edition. Portable Bharat.html embeds each deferred image once, using mobile-resolution art; it is for direct offline review. It preserves full interactive content but is not the distribution format to host for minimum initial transfer. Root documents contain no official school details. Real iOS/Android/WhatsApp-device and measured low-bandwidth performance checks remain necessary; do not call the site 100% optimized without those measurements.


## Scored cinematic edition — 27 November 2026

This section supersedes earlier runtime, font and artwork counts. User explicitly requested music, 10–20 additional illustrations, alternating directions and GSAP choreography. Added twelve separate generated images, bringing the original artwork total to twenty. The additional frames are not generic shapes or stock footage: rider, empty home, locally woven cloth, salt held in a hand, long procession, printing press, displaced family, mother and child at freedom’s dawn, a writing room, irrigated fields, women in science and schoolchildren backstage. Prompts and original paths: cinema-artwork.json; choreography/placement: cinema-scenes.json.

The narrative alternates collective resolve and individual experience. Partition is a restrained scene of displacement without graphic violence. Its music cue falls to a sparse solo motif before the warmer dawn section. The stage image is a fictional performance, not a photograph or claim about the school.

**Typography:** Cormorant Garamond remains the primary narrative/display voice; DM Sans remains the quiet interface. Added local Archivo Black Regular for the 1942 protest broadside (46–142px, 1.02 line height), and Caveat Regular for handwritten marginal captions (25–48px, 1.1 line height). Four families have distinct era/functional roles; do not add arbitrary font changes. New font sources are Google Fonts; both OFL licences are bundled. Ashes #292b30 is the restrained grief pigment; existing indigo/ivory/saffron/forest/carmine remain canonical. All critical text keeps a scrim/clear field.

**Motion:** Vendored GSAP 3.15.1 core, with its original copyright/licence notice, drives paused per-scene timelines through the native scroll clock. A frame enters from either left or right, settles with a small camera move and overlaps the preceding image. No library captures wheel/touch input, and no second scroll physics layer fights the browser. Source cinema.js and cinema.css extend the original controller. Reduced motion reparents the sequences into a static reading gallery and disables guided scrolling. Contextual text/captions remain HTML.

**Score:** A Story Still Being Written, an original 240-second synthesized stereo composition. Authored melody, chord changes, string-like pads, flute-like voice, plucked tones, bells and restrained percussion; no borrowed song, recording or sound sample. Re-render source is music-source/compose_score.py. MP3 is 112 kb/s stereo, 3,361,057 bytes, requested only after audio activation in the split site. The hero explicitly offers Play with music. Pause/navigation/hidden tab stop playback; resume seeks to the film clock. Music volume also scales the quieter original effects. Device/headphone listening remains necessary before a final mix is approved.

**Pacing:** Same ten chapters, now 240 seconds to give twenty images breathing room. Durations: 10,30,22,27,20,40,34,20,20,17 seconds. Main invitation access remains immediate; manual scrolling has no time limit. Final practical details remain placeholders.

**Delivery:** index.html is preferred for eventual hosting, with progressive artwork loading and optional music download. Generated Bharat.html includes the score, GSAP, fonts and phone artwork for offline review, approximately 9.32 MiB; this larger all-in-one file is not the low-transfer hosted edition. No deployment is authorized.


## Scenic motion refinement — Shopify reference, 27 November 2026

Live reference https://www.shopify.com/editions/winter2026 inspected at desktop and 390px portrait: painted figures separated from the landscape, a central focal point with fine radial construction lines, an opening composition that repositions into the chapter view on scroll, a bright transition between reaching hands, rough paper boundaries, and quieter typographic editorial sections. Some embedded product demonstrations reported unavailable media; those were not evaluated. No Shopify artwork, product UI, shaders, code or audio are reused.

Adaptation: an original engraved sun/sky instrument behind Delhi, foreground cloud contours and a migratory-bird layer, a short title entrance that finishes in under three seconds, and scroll-linked environmental details specific to the chapter (cotton filament, salt-tide marks, ink impressions, dawn seam, lunar trajectories). The sun is a creative symbol, not a school or government emblem. A rough print edge joins paper and ink chapters. The 1947 seam carries a narrow warm opening, separating the grief scene from dawn without celebratory flashing. This builds depth through foreground/middle/background movement, preserving the existing print palette, four font roles, and twenty illustrations.

One focal point at a time. Background line opacity stays below .25; no decorative text, rotating UI, cursor dependency, scrolling physics replacement, or continuous full-screen particle simulation. New environmental movement is driven by the existing scroll clock and freezes when the reader stops. A single brief entrance is the only time-driven effect. Reduced motion removes environmental movement and the entrance; substantive art stays available. The cinematic sources remain canonical; stagecraft.js/css extend them. No new runtime library or external asset request.

Verification target: phone widths 320 and 390, desktop, readable hero/actions, late chapter overlays, reduced motion, timeline unchanged at 240s, local/portable build. Recognition remains an aspiration, not an endorsement or expected result.


## Evidence-led editorial pass — REA workflow, 27 November 2026

The user explicitly selected https://github.com/morluto/rea. Read the installed reverse-engineer-anything skill (v24) and current repository description. No connected REA tools; official CLI diagnostic refused Node 25.2.1 (supported release required). No engine analysis or REA Evidence IDs were produced. Apply the skill’s observe → trace → reconstruct → verify method with browser/source evidence; do not claim a REA engine scan.

Observed weakness: at 390px, cloth chapter progress .814 had heading/body opacity 1, memory artwork opacity 1 and handwritten caption opacity 1. The main narrative crossed the market subjects. Source trace: cinema.js faded notes but left threads/voices copy permanently visible. Design change: narration yields before the new picture settles, then its caption appears as a separate beat. The 1857 rider yields back to the narrative before the empty home enters. The midnight chapter separates displacement, the opening seam, independence copy, and family hope. Existing type, palette, drawings, music, 240s runtime and native scroll stay canonical.

Image entrances use a restrained paper tilt and counter-moving image/caption layers rather than moving every layer identically. Caption entrance follows the image and returns to a static, fully visible position in reduced motion. No extra library, asset or tracking is added. Practical event access remains immediate. Evidence and limitations: INVESTIGATION.md.


## Layered theatre edition — 27 November 2026

Implementing the REA investigation’s core lesson: author independent scenic layers against a shared scroll clock. The hero becomes a distant sky/city plate, a transparent original gateway, engraved atmosphere and foreground print contours; the 1857 foreground is cleaned and staged separately. A scene-camera data module records normalized keyframes, interpolation and the original 1947 aperture. Native scrolling, four-minute playback, existing original score and all invitation controls remain canonical. No Shopify assets, code or authored keyframes are reused.

The biggest risk is adding depth at the cost of phone rendering or text clarity. Use a few DOM image layers and transforms instead of a full WebGL stack. Fine-pointer desktop may receive a small bounded pointer offset; touch/reduced-motion paths do not. No continuously running ambient render loop. The 1947 effect is one deterministic organic ink aperture, paired with a restrained light edge, followed by the existing independence reading and family beat. Reduced motion exposes the existing complete static narrative and removes all aperture/camera movement. Asset generation is for original landscape/cutout layers and refinement of the existing figures, with prompts and provenance retained.

Opening camera direction: horizon nearly still, gateway advances and drifts laterally, print contours move faster at the near edge. Text stays in a stable reading plane. 1857: people and architecture have distinct camera tracks, returning to an unobstructed narration beat. Motion data is testable and reversible; no easing loop or second scroll physics layer. First-frame art and title remain visible immediately; extra layers enhance the ready base art rather than gating entry behind a loader. Quality remains unverified on physical iOS/Android devices until those checks are performed.

Layer asset prompts and original generation paths: camera-artwork-v4.json. The source PNG alpha is preserved in WebP. Phone sky and gateway together add 160,608 bytes; original hero remains available until both layers load. Portable edition is approximately 9.45 MiB. Quality tiers select bounded depth for fine pointers, smaller motion for touch/data-saving/low-memory paths, and no camera movement for reduced motion. This is capability-based behavior, not measured physical-device performance. The 1942 stage correctly uses Carmine under ivory type, restoring the documented 6.32:1 flat pair.
