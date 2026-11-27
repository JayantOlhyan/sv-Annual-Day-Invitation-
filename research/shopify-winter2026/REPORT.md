# Shopify Winter ’26 — REA motion investigation

27 November 2026. Target: [Shopify Winter ’26 Editions](https://www.shopify.com/editions/winter2026). Scope: the opening, chapter backgrounds/transitions, animation coordination and mobile/performance decisions. This report informs the original Bharat invitation; it does not reproduce Shopify’s artwork or code.

## What the investigation establishes

The opening is a staged WebGL scene driven by authored Theatre.js animation data, with independent object transforms, camera movement, lighting and particles. Transitions use a custom multipass compositor. DOM typography/navigation and Rive components sit alongside that scene system. The mobile strategy is materially different from simply shrinking the desktop experience.

REA ran successfully using a temporary Node 24.22.1 runtime and rea-agents 6.10.1. System Node and agent registration were not changed. Two actual static-analysis runs parsed 19 downloaded JavaScript files, approximately 2.22 MB in total, without syntax failures. Full machine-readable Evidence is retained separately from the invitation bundle. Static semantic coverage is **partial**, particularly in large renderer/framework bundles. This is a bounded reconstruction, not a claim of recovering the entire application.

## Evidence and attribution

| Label | Type and scope | Result |
|---|---|---|
| S1 | REA: page/route/background snapshot, 15 JavaScript files | 582 findings; all 15 parsed; partial semantic/application graph |
| S2 | REA: hero/effects/object/timeline-runtime snapshot, 4 JavaScript files | 368 findings; all 4 parsed; partial semantic/application graph |
| T1 | Direct inspection of the public hero Theatre state referenced by page data | 50,279-byte JSON, SHA-256 recorded in hero-timeline-provenance.json |
| B1 | Live browser observation at 1280×720 | Layered opening, independent composition change, bright central reveal, rough chapter boundary; full-viewport canvas present |
| B2 | Same desktop browser narrowed to 390×844 | Composition/crop changes, no observed horizontal overflow; canvas and Lenis remain present |
| M1 | Focused manual source tracing of captured files | Symbol/byte locations below corroborate and explain S1/S2; these are source observations, not REA runtime captures |

Full parent REA Evidence IDs:

- S1: `ev_c93c5fc8c83301de3ca64c4f05f42067469656be78cd045dd1f97b69154ed32c`
- S2: `ev_9965169e89d8be796f4bb0f6cc7ec3c7dcd51013e8fbbf365f1f0717215fd3c7`

The summary projections have their own IDs; the identifiers above refer to the complete analysis records. B1/B2/M1/T1 are local report labels, not fabricated REA Evidence IDs. Download manifests retain exact source URLs, sizes and SHA-256 digests. Byte offsets below are UTF-8 offsets in those exact captured filenames.

## How the motion is assembled

```mermaid
flowchart TD
  A[Scroll and pointer input] --> B[Section progress and scene selection]
  B --> C[Authored Theatre timeline]
  C --> D[Camera, objects, light and particles]
  D --> E[Current and next scene render targets]
  E --> F[Organic transition and finishing effects]
  F --> G[Full viewport background]
  B --> H[DOM headings and navigation]
  I[Detected device and GPU capability] --> J[Quality tier or image fallback]
  J --> G
```

### 1. The scene is authored, not improvised by a scroll handler

The hero loader reads `backgroundAnimation.url`, creates the Theatre project/sheet, and mounts the camera, effects, particles, lights and individually identified scene assets. Section progress becomes a position in that shared timeline. Object transforms and camera framing therefore stay coordinated through one scene state.

The entry also has an independent, five-second cubic-out introduction after a short delay. The source includes conditions that skip it when the introduction has already completed or the reader has entered elsewhere. That introduction must not be confused with the scroll-linked story duration.

M1/S2: `HeroScene-4mSVIJQ4.js`, `H`, byte 472; `Effects-Bz8PV0_6.js`, `bI`, byte 759 and `hg`, byte 1177.

### 2. Depth comes from independently staged assets and a moving camera

The object binding supports position, rotation, scale, visibility, material values and animation/frame progress. Camera handling includes bounded, smoothed pointer pan/tilt. The source accepts texture, video and GLB assets; this is more capable than moving a finished illustration as one flat rectangle.

This explains the observed foreground/landscape separation. It does not establish the exact geometry of every object: no GLB geometry was downloaded or inspected in this investigation.

M1/S2: `Butterflies-vsaTbGIi.js`, asset dispatch `Da`, byte 97117; Theatre-bound object `Qo`, byte 97881; camera `Pa`, byte 109329.

### 3. Chapter boundaries are rendered transitions

The background system renders neighboring scenes into separate targets. A custom shader combines current/next textures using progress, noise and a normal texture. Its hero reveal uses a projected center; other boundaries use an organic curved threshold. Edge treatment, glow, antialiasing and optional bloom contribute to the result seen in B1.

The rough paper edge is therefore part of a coordinated visual transition. A CSS polygon can evoke the material but does not reproduce this rendering process.

M1/S1: `Background-JsEE51pP.js`, compositor shader `uI`, byte 1024607; pipeline `dI`, byte 1034337. Semantic analysis of this large bundle was resource-limited, so these details rely on focused source corroboration plus B1 rather than an asserted complete recovered graph.

### 4. Ambient particles are controlled scene elements

Particle rendering uses GPU points with count, size, opacity, turbulence and timing controls. The inspected implementation has a pooled upper capacity; the captured hero state chooses 500 particles. Their visibility is also keyframed, so they build toward specific moments rather than remaining equally prominent throughout.

Butterfly rendering exists as instanced geometry with animated wings. **The captured hero state disables butterflies.** Finding a component in a bundle does not prove it appears in the live hero.

M1/S2: `Butterflies-vsaTbGIi.js`, particle shader region byte 116562, particle component `ka`, byte 119165; butterfly component `Ua`, byte 125326. Configuration corroboration: T1.

### 5. Typography and small interactive media have their own layer

Headings, chapter navigation and search remain DOM content rather than being painted into the background canvas. The page also includes Rive components. The inspected Rive wrapper starts without autoplay, uses visibility observation to pause offscreen, and checks its reduced-motion preference before playing.

That verifies the Rive wrapper’s behavior in source. It does **not** establish reduced-motion compliance for the entire WebGL hero; the inspected camera/particle/intro paths did not establish equivalent handling.

M1/S1: `RiveInner-CjfwzzhI.js`, wrapper `he`, approximately byte 750; visibility handling around byte 2313 and playback guard around bytes 2738–2916. DOM corroboration: B1/B2.

## The critical mobile and performance decisions

The route selects fallback imagery when GPU detection identifies a mobile device unless its explicit force-WebGL option is enabled. GPU tier zero also takes a fallback path. Desktop uses Lenis; the mobile branch uses passive native scrolling. The renderer additionally limits pixel density, supports quality tiers, mounts neighboring scenes selectively and can lower quality after sustained poor frame rate.

This is an intentional delivery strategy: preserve composition while reducing rendering demands. It is not evidence that every phone achieves a particular frame rate.

B2 is a **narrow desktop viewport**, not an iPhone/Android test. It retained both the WebGL canvas and Lenis, consistent with a desktop device branch despite its 390px width. No physical mobile device was tested.

M1/S1 locations:

| Decision | Captured source location |
|---|---|
| Native mobile scroll / desktop Lenis | route `(_locale).editions.winter2026-Rc1Oekzs.js`, `ro`, byte 191131 |
| Device/GPU fallback selection | same route, `lo`, byte 194357 |
| Nearby-scene mounting | `Background-JsEE51pP.js`, `oC`, byte 855646 |
| Capability / image fallback | same background, `cC` / `fC`, bytes 857584 / 858044 |
| Render pipeline / quality adjustment | same background, `dI`, byte 1034337 |
| Pixel-density limits / canvas configuration | same background, `nv` / `pI`, bytes 1042204 / 1042362 |

## What the authored hero data proves

T1 contains a positional sequence of length 10 with 30 subdivisions per unit. These are scroll-mapped sequence coordinates, **not a ten-second video**.

Representative authored tracks include:

- A foreground asset becoming visible between positions 0.5 and 1.
- Camera Z moving through approximately −18.57, 6.45, 10.34 and −2.29 at different beats; field of view narrows from 25 to 22.
- A separate frame-progress track for another asset.
- Bloom changing from 3.5 to 1 to 0.2 around a transition.
- Particle opacity rising and falling across multiple keyframes.

Those tracks substantiate coordinated camera-led staging. State names with no established binding are not treated as proof of visible objects or active effects. The original keyframes are research evidence, not parameters to copy into Bharat.

## What this changes for our invitation

These are proposed original design/engineering decisions, separated from Shopify observations:

| Priority | Adaptation for Bharat | Purpose |
|---|---|---|
| 1 | Split selected original illustrations into foreground, subject and landscape layers, then author a shared camera plan | Move from flat image entrances toward meaningful depth |
| 2 | Give 1947 one distinctive ink-and-light transition tied to the original score | Concentrate the memorable effect at the story’s turning point |
| 3 | Author layer transforms, reading intervals and transitions together in scene data | Keep motion, captions and narrative from competing |
| 4 | Keep native scroll, portrait crops and a simplified compositing path as the phone baseline | Preserve usability across ordinary school-family devices |
| 5 | Add an optional richer renderer only after real-device measurements justify it | Avoid imposing the desktop pipeline on all phones |
| 6 | Keep complete reduced-motion reading and immediate event access | Preserve access to both the story and invitation |

Our current invitation uses original raster scenes, GSAP-driven frames and SVG/CSS environments. Its typography/material language already fits the brief, but that is not equivalent to Shopify’s independently staged assets and camera choreography. Adding more libraries alone will not close this gap. Original asset preparation and a deliberate shot plan are the next substantive improvements.

## Checklist and remaining unknowns

| Investigation question | Status |
|---|---|
| Actual REA engine run and retained Evidence | Answered |
| Hero scene/timeline structure | Answered within captured modules/data |
| Background and transition mechanisms | Answered with bounded static tracing and visual corroboration |
| Device fallback and scroll branching | Answered in source; physical-device behavior unverified |
| Rive visibility/reduced-motion handling | Answered in the inspected wrapper |
| Whole-page reduced-motion behavior | Unresolved |
| Exact asset geometry, every product demo and every dynamic module | Outside this bounded capture |
| Real-phone frame rate, memory, battery and slow-network behavior | Unresolved; no measurements performed |

Some live product demonstration media reported unavailable. No claim is made about their unseen animation. No browser scenario was recorded by REA: B1/B2 observations used the host browser tool. No authenticated backend, source maps, private code or native binary was examined.

Full semantic recovery remains partial: S1 reports alias/member-mutation constraints in the renderer/framework and semantic retention limits; S2 also reports retention/alias limits. Those unknowns are retained in the accompanying evidence summaries. They must not be interpreted as absent functionality.

The website implementation was not changed during this investigation. No publication, deployment or external communication occurred. The compact report/manifests live with the invitation project; the approximately 239 MB of full machine-readable REA records and the immutable captured public scripts are kept separately under the workspace’s `research-evidence/shopify-winter2026-2026-11-27` directory. Their absolute locations are recorded in evidence-index.json.
