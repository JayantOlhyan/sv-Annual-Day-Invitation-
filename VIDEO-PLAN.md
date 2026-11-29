# Bharat — original moving-print footage

29 November 2026. Six moving-print shots are planned. The Delhi opening and the 1857 rider play in the invitation. Swadeshi, the Partition station, independence dawn and the closing curtain use illustrated scenes while their footage is pending.

## Production decision

Animate selected original illustrations rather than replace the invitation with a single film. The native two-minute scroll story, HTML typography, chapter controls, original score and immediate event access remain the composition. Short clips add atmosphere where movement conveys something the still does not. Preserve stills everywhere, especially reduced motion and constrained connections. Do not promise award recognition.

Start with one opening test. Evaluate its actual portrait framing, first-frame continuity, temporal stability and texture before spending credits on the remaining shots. Target durations below are creative briefs; choose supported durations only after checking the account UI. Use original existing artwork as image references if Flow supports it; upload only the selected illustration, never the repository or unrelated personal files.

## Shared visual direction

Living copperplate engraving on fibrous paper. Midnight indigo #101f29, ivory #f1ead8, controlled saffron #e8aa61; forest pigment appears after independence. Visible etched crosshatching and imperfect ink edges. Faces and architecture remain stable. Subjects move subtly while the print texture stays attached to surfaces. Deliberate slow camera, one movement per shot, no rapid cutting, artificial zoom bursts or handheld shake. Preserve negative space for separate HTML typography. No generated writing, logos, dates, school badges, dialogue, recognisable copyrighted characters or archival claims. All historical imagery is an illustrative reconstruction requiring school editorial review.

Use portrait composition for the phone master, with a composed wider alternative later if required. Do not crop a landscape render blindly. Keep key subjects inside the central 60% and protect the top and bottom interface areas. The school performance image is fictional, not actual school footage.

## Shot briefs

### 01 — A city holding its breath (opening test, target 6–8 seconds)

Reference: dist/assets/delhi.webp. Layer references, only if needed: hero-sky-v4.webp and hero-gateway-v4.webp.

Prompt: Animate this original illustration as a restrained living engraving. Preserve its exact architectural silhouette, etched linework and indigo/ivory pigment. A very slow forward camera drift approaches the gateway; distant haze shifts gently behind it and two tiny birds cross the distant sky. Architecture remains rigid, no morphing stone or changing details. Keep the left reading area quiet and dark. The first frame closely matches the supplied image. End with a near-still hold. Portrait cinematic composition. No words, captions, emblems, added buildings, talking faces, music or abrupt cuts.

Purpose: immediate intrigue behind the stable title. Retain the current layered hero until this shot demonstrates a clear improvement.

### 02 — Resolve in the dust (1857, target 6–8 seconds)

Reference: dist/assets/resistance-rider.webp.

Prompt: Bring this etched illustration to life with one slow lateral camera drift. Preserve the rider, clothing, horse proportions and historical setting exactly as illustrated. A small fold of fabric stirs and suspended dust drifts close to the ground; the horse shifts its weight slightly without galloping. Restrained indigo and warm paper. Keep the face stable and understated. No weapons firing, battle spectacle, injury, extra limbs, added crowds, writing or cuts. Finish in a quiet hold.

Purpose: hold on resolve through the chapter exit. The empty-home illustration remains in reduced-motion reading. Reject any anatomy instability.

### 03 — Work becomes resistance (Swadeshi, target 6–8 seconds)

Reference: dist/assets/threads.webp.

Prompt: A quiet moving copperplate illustration based precisely on this frame. The spinning wheel turns slowly and consistently; a single cotton thread moves under gentle tension. Preserve hands, fingers, clothing, room geometry and the crosshatched print surface. Minimal camera movement, indigo shadows and ivory fibre, one restrained warm highlight. No extra hands, duplicated spokes, disappearing thread, text, photorealistic skin, dialogue or cuts.

Purpose: tactile human effort. Hand and wheel continuity are mandatory; retain the still if the model fails them.

### 04 — What was carried (1947 displacement, target 6–8 seconds)

Reference: dist/assets/partition-station.webp.

Prompt: A dignified, nearly still engraved reconstruction of displacement, faithful to the supplied composition. Families stand quietly with their belongings; a cloth edge lifts gently, distant station haze moves, and the camera makes an almost imperceptible lateral drift. Preserve individual faces, figures, luggage and architecture. Charcoal, indigo and muted paper, low saturation. No graphic violence, panic spectacle, crying close-ups, triumphant flag reveal, added people, moving train near people, written signs, music or dramatic cuts. End in stillness.

Purpose: allow grief its own beat. Never morph a displaced family into a celebratory scene.

### 05 — The light we inherit (1947 dawn, target 6–8 seconds)

Reference: dist/assets/dawn.webp, followed by the existing freedom-family.webp still.

Prompt: Animate this original engraved dawn illustration without changing its subjects or composition. A low warm light gradually reaches the existing horizon, gently revealing saffron and forest pigments within the etched image. Slow, controlled atmospheric movement and a very slight forward camera drift. Keep anatomy and architecture stable. Hope should feel quiet and earned. No fireworks, confetti, generated lettering, emblems, new monuments, morphing people, dialogue, music or cuts. Hold the final illuminated composition.

Purpose: the existing reversible ink aperture bridges shot 04 and this shot; the website owns the transition, timing and historical text. Keep that transition outside the generated clips.

### 06 — Before the curtain rises (present / invitation, target 6–8 seconds)

Reference: dist/assets/backstage-future.webp.

Prompt: Preserve this fictional illustrated school performance tableau as a living print. A curtain edge shifts, stage light warms gently and the existing figures make tiny natural posture adjustments. Camera eases forward very slowly, with room for separate invitation text. Retain etched faces, clothing and the indigo, ivory and saffron identity. No identifiable real students, new school logo, text, lip-sync, applause, extra figures or cuts. Finish in a poised still hold.

Purpose: connect the historical story to the coming performance without implying the illustration depicts the actual school.

## Acceptance and integration gates

1. Verify account, model, generation cost, duration, aspect ratios, download rights and visible watermark behaviour in Flow. Use an explicitly agreed credit ceiling for a batch; do not buy credits or upgrade a plan.
2. Render shot 01 once, inspect the full exported clip, and record prompt, model, settings, credit use and output path. A prompt submission alone is not a finished asset.
3. Reject flickering linework, changing faces, deformed hands, unstable architecture, baked-in text or visible watermarks that conflict with the composition. Check output terms before reuse. Generated does not guarantee exclusive rights or historical accuracy.
4. Encode actual approved exports into phone-appropriate video plus a still poster. Initial targets, not measurements: 540–720px portrait, roughly 1–2 MiB per short clip, muted H.264 MP4 for broad playback support. Check quality before enforcing a byte target. Do not embed every clip in the portable HTML.
5. Progressively attach only the current/nearby clip. Use playsinline, muted and preload=none; handle rejected play promises, decode errors and buffering by retaining the poster. Pause offscreen, on story pause, hidden tab and dialogs. Reduced motion and save-data start with stills; offer an explicit motion choice. Never make event access wait on video.
6. Use a single playback owner. On guided playback align clips to the existing scene clock; on manual scroll prefer a bounded scene entrance/hold, not repeated currentTime seeking on every scroll frame. Determine the best approach from real encoded keyframes and physical phone tests.
7. Keep the original optional score separate. Disable generated audio by default; sound cannot be required to understand the story. No borrowed soundtrack or archival voice recordings.
8. Verify cold load, scrolling, backwards navigation, pause/resume, hidden tabs, sound, reduced motion, failed downloads and full-screen behaviour on real iOS Safari and Android Chrome before claiming mobile optimization. Compare transfer and smoothness with the current still edition.

## Export status

The two published clips came from the approved Canva renders. A separate ten-second Gemini opening was visible in the generator, but its export could not be verified. The production manifest records the website encodes and pending scenes.
