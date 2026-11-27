/* Shared timeline math: time stays independent of phone height and scroll length. */
(function (scope) {
  'use strict';
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  function create(items, documentHeight, viewportHeight) {
    let clock = 0;
    return items.map((item, index) => {
      const duration = Number(item.duration);
      if (!Number.isFinite(duration) || duration <= 0) throw new Error('Each scene needs a positive duration');
      const start = item.top;
      const end = Math.max(start, index + 1 < items.length ? items[index + 1].top : documentHeight - viewportHeight);
      const segment = { id: item.id, start, end, from: clock, to: clock + duration, duration };
      clock += duration;
      return segment;
    });
  }
  function positionAt(segments, time) {
    const segment = segments.find((item) => time < item.to) || segments[segments.length - 1];
    return segment.start + (segment.end - segment.start) * clamp((time - segment.from) / segment.duration, 0, 1);
  }
  function timeAt(segments, position) {
    const segment = segments.find((item) => position < item.end) || segments[segments.length - 1];
    const span = segment.end - segment.start;
    return segment.from + segment.duration * (span ? clamp((position - segment.start) / span, 0, 1) : 0);
  }
  const api = { create, positionAt, timeAt };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else scope.BharatTimeline = api;
})(globalThis);
