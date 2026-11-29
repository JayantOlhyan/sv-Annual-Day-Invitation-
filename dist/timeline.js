/* Shared timeline math: time stays independent of phone height and scroll length. */
(function (scope) {
  'use strict';
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  function create(items, documentHeight, viewportHeight) {
    let clock = 0;
    const segments = items.map((item, index) => {
      const duration = Number(item.duration);
      if (!Number.isFinite(duration) || duration <= 0) throw new Error('Each scene needs a positive duration');
      const start = item.top;
      const end = Math.max(start, index + 1 < items.length ? items[index + 1].top : documentHeight - viewportHeight);
      const segment = { id: item.id, start, end, from: clock, to: clock + duration, duration };
      clock += duration;
      return segment;
    });
    const speeds = segments.map(({start, end, duration}) => (end - start) / duration);
    // Use the same velocity on both sides of each cut, easing in and out of the full film.
    return segments.map((segment, index) => ({
      ...segment,
      entrance: Math.min(speeds[index - 1] ?? 0, speeds[index]) * segment.duration,
      exit: Math.min(speeds[index + 1] ?? 0, speeds[index]) * segment.duration,
    }));
  }
  function distanceAt(segment, t) {
    const span = segment.end - segment.start;
    return t * (segment.entrance + t * (3 * span - 2 * segment.entrance - segment.exit
      + t * (segment.entrance + segment.exit - 2 * span)));
  }
  function positionAt(segments, time) {
    const segment = segments.find((item) => time < item.to) || segments[segments.length - 1];
    const fraction = clamp((time - segment.from) / segment.duration, 0, 1);
    if (fraction === 1) return segment.end;
    return segment.start + distanceAt(segment, fraction);
  }
  function timeAt(segments, position) {
    const segment = segments.find((item) => position < item.end) || segments[segments.length - 1];
    if (position <= segment.start) return segment.from;
    if (position >= segment.end) return segment.to;
    const distance = position - segment.start;
    let low = 0, high = 1;
    // The scroll curve is monotonic, so we can invert it without a second approximation.
    for (let i = 0; i < 36; i++) {
      const mid = (low + high) / 2;
      if (distanceAt(segment, mid) < distance) low = mid;
      else high = mid;
    }
    return segment.from + segment.duration * (low + high) / 2;
  }
  const api = { create, positionAt, timeAt };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else scope.BharatTimeline = api;
})(globalThis);
