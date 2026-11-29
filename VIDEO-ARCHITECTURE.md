# Moving-print playback

The guided film runs for 120 seconds. The Delhi opening and 1857 rider have silent, inline media. All scenes also have illustrated artwork. See [the design](DESIGN.md), [shot briefs](VIDEO-PLAN.md) and [production manifest](VIDEO-PRODUCTION.json).

`dist/story.js` owns reader intent, timed scrolling, score and dialog state. `dist/cinema.js` owns cue eligibility, one active clip, and the transition from artwork to the first decoded video frame. Cue bounds describe progress through a pinned stage. A clip's own duration is independent of both the stage bounds and the guided chapter time.

```mermaid
flowchart LR
  A[Guided film clock] --> B[Story controller]
  B --> C[Illustrated scene and camera]
  B --> D[One active video cue]
  B --> E[Original score]
  D --> F[Illustrated fallback]
  G[Reduced motion or data saving] --> F
```

Existing video cues use `data-motion-src`, `data-play-from` and `data-reset-before`. Muted inline media starts only when an eligible cue is reached. Manual reading, reduced motion and data saving use illustrations. Pausing or opening a dialog pauses the active clip. Failed media leaves the artwork visible. The score starts automatically when allowed by the browser and otherwise waits for a tap.

Review each pending export for anatomy, historical framing and mobile crop. Keep the Partition station and independence dawn as separate shots around the website’s ink aperture.
