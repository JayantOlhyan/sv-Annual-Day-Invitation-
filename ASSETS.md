# Asset provenance

All five illustrations were generated with the built-in OpenAI image-generation tool for this prototype. They are artistic reconstructions and contain no supplied school/student identity. The tool's generated-image originals are preserved; production WebP copies are bundled in `dist/assets/`. Conversion uses cwebp quality 85 and preserves foreground transparency. No artwork or code from SBS was downloaded or reused.

| Asset | Original generated file | Role |
|---|---|---|
| delhi.webp | exec-5cfeec6e-3bc8-4343-8ef8-9f6f87c40eec.png | Opening / 1857 architectural background |
| march.webp | exec-e89e8381-70aa-480a-9657-4f65adf09c33.png | 1930 procession |
| dawn.webp | exec-e3bfadd7-7a91-423b-a5ba-8a35674364fb.png | Colour independence reveal |
| future.webp | exec-aa0af94e-e0bc-4a17-a5bc-9e958dd0a24e.png | Schoolgirl and scientific horizon |
| people-1857.webp | exec-6da19e78-3c19-43a8-9371-3011b09ae309.png | Separate transparent foreground layer |

Originals are under `/Users/jayantolhyan/.codex/generated_images/01a2183e-d63b-7d11-a195-4d411cc941dc/`. The deliverable has no dependency on that directory.

## Production prompt set

The following prompts record the art direction used for each generation; mechanical requests to save and return the local path are omitted.

### Delhi

Use case: historical-scene. Create an original high-detail museum editorial ink and woodcut illustration for a cinematic school invitation about India's history. Wide 1536x1024 landscape. A majestic ancient Delhi Mughal sandstone gateway and fort battlements at the RIGHT half, finely engraved domed chhatris, weathered archway, distant domes; lower left foreground a single dark antique flowering branch and a few small human silhouettes in period Indian dress, thin distant smoke. Architectural scene inspired by 1857 Delhi, not a literal historical record. Deep midnight indigo and petrol blue ink on tactile ivory rag paper, restrained burnt saffron pigment in the clouds and archway, coarse print grain, exquisite hand-hatched detail, drypoint etching, layered torn ink wash edges. Immersive moody dawn, dramatic dark silhouette foreground, richly textured. LEFT 45 percent mostly dark indigo atmospheric negative space for large ivory website title; TOP 15 percent dark quiet atmosphere. Architecture concentrated on right, no centrally composed title. No text, no typography, no watermark, no modern buildings, no flags, no triangles, no flat vector look, no UI. An original artwork, do not reproduce any artist or existing illustration.

### March

Use case historical-scene. Original panoramic hand engraved Indian freedom movement artwork for a cinematic editorial scroll website, landscape 1536x1024. A flowing procession of Indian women and men in 1930s khadi clothing walking from left to right on a coastal path, sparse seashore, windswept trees, old wood block printing aesthetic, not a literal archival document. View from low side angle, large foreground figures right, smaller procession extending into left distance, expressive human faces, beautifully observed clothing. Charcoal black and muted indigo ink on ivory handmade paper with restrained vermilion pigment, scratched hatching and broken print registration, no photographic look. Top half spare misty ivory with no important subjects for live website text; figures across lower 55 percent. Restrained, dignified, moving, detailed, atmospheric. No printed text, no watermark, no contemporary clothing, no copied artwork, no UI.

### Dawn

Use case historical-scene. Original cinematic Indian independence dawn artwork, 1536x1024 wide landscape. Red Fort inspired 17th century Delhi sandstone architecture, sweeping low battlements across the lower half with precisely engraved domed chhatris; small crowds in 1940s Indian clothing seen from behind at bottom; a single Indian tricolor at right third, correct horizontal saffron white green and small navy Ashoka wheel on white band. Huge rising saffron sun behind the fort right side, swallows soaring. Intaglio engraving and layered hand printed lithograph on tactile warm ivory paper. Inky blue shadows, deep forest green, glowing saffron and cinnabar, broken ink edges, screenprinted grain. Lower architectural detail exquisite, upper left quiet dark deep indigo sky for live heading overlay. Dignified hopeful expansive, no fireworks, no celebratory confetti, no text, no watermark, no UI, no modern objects. No copied artwork.

### Future

Use case illustration-story. Original editorial hand-printed panoramic artwork for a cinematic India history website, wide 1536x1024. A collage of India's future: Indian schoolgirl age 12 in simple uniform seen from behind at LOWER LEFT gazing upward, a beautifully etched Indian rocket rising at far RIGHT through stylized billowing ivory clouds, distant radio telescope dishes, green agricultural fields, a little railway viaduct and modern Indian city skyline in lower middle distance, no recognizable logos. Top left half spacious midnight indigo night sky with fine star dust and pale etched moon, no text. Etching, drypoint, screenprinted pigment on textured paper, not a photograph or 3D render. Midnight indigo, dusty emerald, warm ivory, restrained saffron. Exquisite human drawn linework, purposeful complex composition, optimistic but contemplative. Leave upper left and central sky clear for real typography. No text, no watermarks, no copied artwork.

### Foreground people

Use case historical-scene. A genuinely transparent PNG illustration asset, not a rectangular image: original finely engraved drypoint ink cutout of three Indian people in 1857, seen from the back and three-quarter profile at right, a sepoy in period loose cotton uniform and turban holding a lowered musket, an elderly civilian in a simple shawl and a woman in a sari. Dignified, quietly resolute, no violence, no modern objects. Full length figures standing together on a small fragment of rough earth, very detailed crosshatching and broken woodcut lines. Group concentrated lower right with heads silhouetted distinctly, portrait composition. Ink dark midnight navy with sparse warm ivory hatching and muted saffron highlights, suitable to overlay a dark indigo engraved Delhi architecture scene; figures outlined just enough to distinguish on a dark backdrop. Transparent empty space above and around figures, no background, no opaque paper rectangle, no text, no borders, no watermarks. Do not copy any artwork. This is an artistic interpretation not documentary.

## Other assets

Cormorant Garamond Regular/Italic and DM Sans Regular downloaded from Google Fonts, locally served. SIL OFL licences bundled in `dist/assets/OFL-cormorant.txt` and `OFL-dmsans.txt`. The small sun emblem and functional controls are original inline SVG. Grain is a generated SVG noise filter. All audio is synthesized by `dist/story.js`; there are no third-party recordings. No assertion of legal exclusivity or documentary accuracy is made for generated imagery.

## Expanded mobile edition — 27 November 2026

Eight illustrations total. New built-in image-generation artwork, originals preserved in the same generated-images directory:

- `threads.webp`: exec-95d83819-5b29-43d1-8c7b-018f872f67a4.png. Prompt: Original editorial woodcut illustration for a mobile-first cinematic Indian history story, portrait 1024x1536. Close intimate scene of two Indian women's hands in early twentieth century khadi sari sleeves spinning cotton at a beautifully observed wooden charkha, threads running across the composition, woven textile hanging to upper right, subtle suggestion of a village doorway beyond. Bottom two thirds rich detailed drypoint engraving, top third deep ink navy negative space for real HTML heading. The spinning wheel large lower right and hands centre, human hands anatomically accurate. Warm ivory hatching on midnight indigo and muted teal, small saffron pigments on threads, handmade print texture, tactile linen grain. Not a photograph, no modern objects, no flags, no printed words, no watermark. Art evokes swadeshi as an artistic reconstruction rather than literal record. Original artwork no copying existing art.
- `republic.webp`: exec-64ffcfbe-5602-48f8-8995-08eb2f925bb6.png. Prompt: Original hand-engraved editorial Indian nation-building panorama for a cinematic mobile scroll story, portrait 1024x1536. A beautiful mid-century Indian classroom with woman teacher at an open window at LOWER LEFT, Indian girl writing in a notebook lower middle, outside the window a sweeping visual collage of green agricultural fields, a large river dam with falling water, electricity pylons and a distant modest factory. The classroom and landscape overlap with carefully layered printmaking edges, no rectangular collage boxes. Upper third mostly soft ivory paper negative space for real headings. Colour story: ivory handmade paper, dark forest-green ink, petrol blue and muted saffron. Very detailed drypoint crosshatching, broken ink registration, tactile lithographic pigment, sophisticated museum editorial illustration. Architecture/people an artistic montage not exact historical documentary. Human faces and hands believable. No writing on board or pages, no slogans, no watermarks, no logos, no copied artwork.
- `moon.webp`: exec-a4e97450-efff-4633-a339-6f36a28d343a.png. Prompt: Original cinematic engraved illustration for an Indian space exploration story. Portrait 1024x1536. Lunar surface in LOWER HALF with an Indian-inspired robotic lunar lander standing at lower RIGHT, its gold foil surfaces, thin landing legs, small ramp and little wheeled rover nearby exquisitely etched. This is an illustrative interpretation inspired by Chandrayaan-3, not technical documentation. Black indigo outer space fills upper half with a small luminous Earth near upper right, fine sparse stars. Upper left 40 percent empty navy space for live website text. Massive moon terrain in foreground, dramatic oblique horizon with strongly lit crater rim, pale ivory dusty terrain, metallic muted gold and petrol ink hatching, hand-engraved drypoint and subtle screenprinted grain. No human astronaut, no flag, no text, no logos, no watermark, no artificial 3D render appearance. Original artwork do not copy existing art.

New masters encoded as WebP at quality 83; 900px mobile derivatives at quality 76. Earlier masters retained, mobile derivatives added. Foreground people have a 720px derivative. WOFF versions of the original licensed fonts were compressed with FontTools; no font outlines or naming were changed. Standalone artwork is stored once in an alias registry rather than repeating embedded images for every layer.

Additional historical verification: [CBSE on swadeshi/khadi](https://cbseacademic.nic.in/web_material/Curriculum24/publication/Khadi6.pdf), [PIB on Quit India](https://www.pib.gov.in/newsite/printrelease.aspx?lang=2&reg=48&relid=169670), [National Portal: Republic Day](https://www.india.gov.in/explore-india/facts-of-india/republic-day), [ISRO: Chandrayaan-3](https://www.isro.gov.in/Chandrayaan3.html). No historical images or audio from these sources are reused.


## Scored cinematic edition

Twelve new generated artworks (twenty total), all produced with the built-in image generator. Exact production prompts and original generated file paths are retained in cinema-artwork.json. Placement, caption, alternating direction and normalized entrance time are in cinema-scenes.json. The new masters use WebP quality 81; 800px phone derivatives quality 73. The original generated PNGs were left in place; the project uses its own bundled WebP copies. All twelve were inspected together in the rendered artwork review gallery. They are illustrative interpretations, not archival records.

New type: Archivo Black and Caveat from Google Fonts, locally compressed to WOFF. OFL-archivo.txt and OFL-caveat.txt are included.

Animation: unmodified vendored gsap@3.15.1 from the official npm registry, copyright notice retained in gsap.min.js; licence reference and source recorded in dist/vendor/NOTICE.txt. Documentation: https://gsap.com/docs/v3/GSAP/Timeline/ and licence https://gsap.com/standard-license/. No GSAP assets or fonts are requested from a CDN at runtime.

Music: A Story Still Being Written, an original algorithmically composed and synthesized 120-second stereo score. All melody notes, harmony, instrument synthesis, percussion and synthetic room response are authored in music-source/compose_score.py. No third-party samples, songs, field recordings or impulse responses are used. Composition includes restraint, resolve, a sparse grief section, dawn, rebuilding, space and a hopeful ending. Delivered MP3: dist/assets/bharat-score-120.mp3, 112 kb/s stereo. It can be used with this project; no claim of exclusive copyright over generated material is made. Existing original Web Audio gestures remain as quieter effects.

## Scenic refinement — 27 November 2026

Original vector drawings authored in stagecraft.js and the rough edge in stagecraft.css: engraved solar instrument (creative, not official emblem), cloud contours, bird strokes, cotton filament, salt-tide lines, print registration marks, midnight seam and lunar trajectory/stars. No Shopify asset, code or music was copied. Reference studied visually at desktop and 390px: https://www.shopify.com/editions/winter2026. No additional raster images or fonts introduced in this pass.

## Layered theatre edition

Three reworked assets generated with the built-in image tool using the existing original artwork as edit targets: hero-sky-v4, hero-gateway-v4 (alpha), people-1857-v4 (alpha). Complete prompts and original PNG locations: camera-artwork-v4.json. Compressed WebP masters and phone derivatives are bundled in dist/assets. Original PNGs remain at their generation paths; their alpha is preserved in the project WebPs. These are layer derivatives/refinements of original scenes, not archival images or new official school imagery. No Shopify artwork, models, shaders or animation keyframes were reused.

**1857 rider clip.** `dist/assets/rider-1857-motion.mp4` is a silent 540 × 960 H.264 web encode of the user-approved generated clip `02-bharat-resolve-1857-mobile.mp4`. The matching first-frame poster is `dist/assets/rider-1857-poster.webp`. Both depict an imagined nineteenth-century scene. The 8-second source runs once during guided playback. The poster supplies the same composition for manual reading and media fallback.

**Delhi opening clip.** `dist/assets/delhi-opening-motion.mp4` is a silent 540 × 960 H.264 web encode of `01-bharat-opening-mobile.mp4` from the approved Canva generation. It is 8.042 seconds and 580,211 bytes. The opening uses the existing layered Delhi engraving until the first video frame is decoded or whenever playback uses the illustrated fallback.
