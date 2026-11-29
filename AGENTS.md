# Annual Day invitation project

Read DESIGN.md before visual work. Preserve the selected indigo, ivory and original print/engraving direction. The code in dist/index.html, dist/styles.css, dist/mobile.css, dist/story.js, dist/timeline.js, dist/cinema.js and dist/cinema.css is canonical. dist/Bharat.html is generated with npm run build; do not hand-edit it.

Keep phone-first layouts, native scrolling, immediate event access, reduced motion, optional sound and safe-area-aware touch controls. Do not invent school identity, dates, venue, schedule, food or contact information. Do not deploy, publish, submit forms or send invitations without explicit authorization.

Run npm run check after changes. Inspect the actual phone render before claiming responsive quality. Guided film timing is defined by data-duration on the ten scenes and totals 120 seconds; update timeline tests and documents if the sequence changes. Do not claim 100% mobile optimization without real-device and measured network/performance evidence.

GSAP 3.15.1 is vendored in dist/vendor; preserve its notices. The 120-second original score and all twenty artworks are local. Keep playback synchronized, reduced-motion artwork available, and music muted when the reader has explicitly chosen mute. Default music playback follows browser autoplay policy. Do not hand-edit the generated portable file.

Scenic environments live in dist/stagecraft.js/css. Motion shares the cinema scroll clock; no independent loop. Keep vector details decorative and hidden from assistive technology. Update the cache key in index.html when changing runtime files; the portable builder strips these keys before inlining.

Authored camera tracks and the pure aperture geometry are in dist/scene-camera.js, with composition styling in dist/scene-camera.css. Keep their transforms owned by this controller; do not add competing native/GSAP transforms to the same layers. camera-artwork-v4.json records generated layer provenance. Run scene-camera tests and check forward/backward scrolling when changing tracks.
