const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../dist/story.js'), 'utf8');

function playback() {
  let resolvePlay, rejectPlay, pauses = 0;
  const score = {
    hasAttribute: () => true, currentTime: 0,
    play: () => new Promise((resolve, reject) => { resolvePlay = resolve; rejectPlay = reject; }),
    pause: () => { pauses++; }
  };
  const document = {hidden: false};
  const context = vm.createContext({score, document, volume: () => .5, timeline: [], scrollY: 0, audio: null});
  const functions = source.slice(source.indexOf('  function startMusic()'), source.indexOf('  function soundState()'));
  vm.runInContext(`let musicWanted=false, musicRequest=0; ${functions}; this.api={startMusic,stopMusic};`, context);
  return {api: context.api, document, resolve: () => resolvePlay(), reject: (error) => rejectPlay(error), pauses: () => pauses};
}

test('a delayed first music play cannot restart after Pause', async () => {
  const player = playback();
  const pending = player.api.startMusic();
  player.api.stopMusic();
  player.resolve();
  await pending;
  assert.equal(player.pauses(), 2);
});

test('an intentional pause abort is handled without reporting a music failure', async () => {
  const player = playback();
  const pending = player.api.startMusic();
  player.api.stopMusic();
  player.reject(new Error('AbortError'));
  await assert.doesNotReject(pending);
});

test('a genuine current playback failure remains visible to the caller', async () => {
  const player = playback();
  const pending = player.api.startMusic();
  player.reject(new Error('NotAllowedError'));
  await assert.rejects(pending, /NotAllowedError/);
});

test('a tab hidden during the play request cannot begin background music', async () => {
  const player = playback();
  const pending = player.api.startMusic();
  player.document.hidden = true;
  player.resolve();
  await pending;
  assert.equal(player.pauses(), 1);
});

test('artwork falls back from a responsive derivative once and marks a failed master', () => {
  const listeners = {}, classes = new Set();
  let responsiveRemoved = false, src = '';
  const img = {
    dataset: {src: 'assets/master.webp'}, complete: false,
    closest: () => null,
    addEventListener: (name, handler, options) => { listeners[name] = {handler, options}; },
    removeAttribute: () => {}, classList: {add: name => classes.add(name)},
    parentElement: {querySelectorAll: () => [{removeAttribute: () => { responsiveRemoved = true; }}]},
    get src() { return src; },
    set src(value) { assert.ok(listeners.error, 'error handling must be installed before requesting the image'); src = value; }
  };
  const scene = {
    querySelectorAll: selector => selector === 'img[data-src]' ? [img] : [],
    classList: {add: () => {}}
  };
  const context = vm.createContext({assetURL: value => value, scene});
  const loader = source.slice(source.indexOf('  const loadArtwork ='), source.indexOf("  if ('IntersectionObserver'"));
  vm.runInContext(`${loader}; loadArtwork(scene);`, context);
  assert.notEqual(listeners.error.options?.once, true);
  listeners.error.handler();
  assert.equal(responsiveRemoved, true);
  assert.equal(img.dataset.retried, 'true');
  listeners.error.handler();
  assert.equal(classes.has('asset-error'), true);
});

function keyboard() {
  let handler, pauses = 0;
  const context = vm.createContext({
    addEventListener: (_name, callback) => { handler = callback; },
    pauseFromInput: () => { pauses++; }
  });
  const listener = source.slice(source.indexOf("  addEventListener('keydown'"), source.indexOf('  function applyMotion('));
  vm.runInContext(listener, context);
  return {
    press: (key, tag = 'body', defaultPrevented = false) => handler({
      key, defaultPrevented,
      target: {closest: selector => selector.split(',').some(part => part.trim() === tag) ? {} : null}
    }),
    pauses: () => pauses
  };
}

test('Space on playback buttons reaches their native click without first toggling Pause', () => {
  const keys = keyboard();
  keys.press(' ', 'button');
  assert.equal(keys.pauses(), 0);
  // Arrow keys on a button still scroll the page and must stop guided playback.
  keys.press('ArrowDown', 'button');
  assert.equal(keys.pauses(), 1);
});

test('editing controls keep navigation keys without interrupting guided playback', () => {
  const keys = keyboard();
  keys.press('ArrowDown', 'input');
  keys.press('End', 'textarea');
  keys.press(' ', 'select');
  keys.press('Home', '[role="slider"]');
  assert.equal(keys.pauses(), 0);
});

test('page scrolling shortcuts still pause, while consumed events do not', () => {
  const keys = keyboard();
  keys.press(' ', 'body');
  keys.press('PageDown', 'body');
  keys.press('Home', 'body', true);
  assert.equal(keys.pauses(), 2);
});
