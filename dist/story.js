/* Bharat: native document scrolling, GSAP artwork choreography and an original synchronized score. */
(() => {
  'use strict';
  const $ = (selector) => document.querySelector(selector);
  const root = document.documentElement;
  const t = value => window.BharatLanguage?.t(value) || value;
  const scenes = [...document.querySelectorAll('main > section')];
  const stages = scenes.filter((scene) => scene.querySelector('.scene-stage'));
  const dialogs = [...document.querySelectorAll('dialog')];
  const autoButton = $('#autoscroll');
  const watchButton = $('#watch-story');
  const soundButton = $('#sound');
  const fullscreenButton = $('#fullscreen');
  const motionInput = $('#reduce-motion');
  const volumeInput = $('#volume');
  const score = $('#score');
  const elapsedTime = $('.elapsed-time');
  const progressBar = $('#progress');
  let cinema = null;
  const mediaMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = mediaMotion.matches;
  let metrics = [], pending = false, activeId = '', playing = false;
  let autoFrame = 0, previousTime = null, hasPlayed = false, filmTime = 0;
  let timeline = [];
  let readingPosition = {id:'prologue',fraction:0};
  const assetURL = (path) => window.BharatAssets?.[path] || path;
  const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
  const styleNodes = new Map();
  let audio = null, soundEnabled = false, needsGesture = false, lastDawnProgress = 0;
  let musicPreferred = true, resumeAfterDialog = false, resumeOnReturn = false;
  let scrollYieldTimer = 0;
  // Each visit starts with music preferred; an explicit mute lasts for this visit.
  let musicWanted = false, musicRequest = 0;
  const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
  const ramp = (v, start, end) => {
    const fraction = clamp((v - start) / (end - start));
    return fraction * fraction * (3 - 2 * fraction);
  };
  let noticeTimer;
  const announce = (text) => {
    const node = $('#announcement');
    node.textContent = t(text);
    node.classList.toggle('visible-notice', /unavailable|could not|has ended|have reached|Tap Sound|does not support/.test(text));
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => node.classList.remove('visible-notice'), 6000);
  };
  const style = (selector, property, value) => {
    if (!styleNodes.has(selector)) styleNodes.set(selector, $(selector));
    const node = styleNodes.get(selector); if(node) { if(property.startsWith('--')) node.style.setProperty(property,String(value)); else node.style[property]=value; }
  };

  function measure() {
    metrics = scenes.map((scene) => ({ scene, top: scene.offsetTop, height: scene.offsetHeight }));
    timeline = BharatTimeline.create(metrics.map(({scene,top}) => ({id:scene.id,top,duration:scene.dataset.duration})), document.documentElement.scrollHeight, innerHeight);
    root.dataset.filmDuration = timeline.at(-1).to;
    schedule();
  }

  function render() {
    pending = false;
    const y = window.scrollY, height = innerHeight;
    const final = timeline.at(-1);
    const time = playing ? filmTime : (y >= final.end - 1 ? final.to : BharatTimeline.timeAt(timeline,y));
    progressBar.style.transform = `scaleX(${clamp(time / final.to)})`;
    const elapsedLabel = `${clock(time)} / ${clock(final.to)}`;
    if (elapsedTime.textContent !== elapsedLabel) elapsedTime.textContent = elapsedLabel;
    let current = metrics[0];
    for (const item of metrics) if (y + height * .32 >= item.top) current = item;
    if (current && current.scene.id !== activeId) {
      activeId = current.scene.id;
      $('.current-year').textContent = current.scene.dataset.year;
      document.querySelectorAll('.chapter-list a').forEach((link) => {
        if (link.hash === `#${activeId}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
      if (soundEnabled && audio && audio.context.state === 'running') setSoundScene(activeId);
    }
    let reading = metrics[0];
    for (const item of metrics) if (y >= item.top) reading = item;
    if (reading) readingPosition = {id:reading.scene.id,fraction:clamp((y-reading.top)/Math.max(1,reading.height))};
    if (reduced) return;
    for (const {scene, top, height: sceneHeight} of metrics) {
      if (y < top - height || y > top + sceneHeight + height) continue;
      const p = clamp((y - top) / Math.max(1, sceneHeight - height));
      if (scene.id === 'invitation') { cinema?.update(scene.id,p); continue; }
      if (scene.id === 'prologue') {
        style('.hero-copy', 'transform', `translate3d(0,${p * -32}px,0)`);
        style('.hero-birds', 'transform', `translate3d(${-p * 70}px,${-p * 30}px,0)`);
      } else if (scene.id === 'threads') {
        style('.threads-art', 'transform', `translate3d(${p * -12}px,${p * -20}px,0) scale(${1.02+p*.035})`);
        scene.querySelectorAll('.thread-lines path').forEach((path,index) => path.style.strokeDashoffset = 1-ramp(p,.05+index*.07,.85));
      } else if (scene.id === 'resolve') {
        scene.querySelectorAll('.broadside h2>span').forEach((word,index) => {
          const beat = ramp(p, index*.13, .3+index*.13);
          word.style.transform = `translate3d(${(1-beat)*(index%2 ? 10 : -10)}px,0,0)`;
          word.style.opacity = 1;
        });
      } else if (scene.id === 'republic') {
        const documentBeat = ramp(p,.27,.41);
        style('.republic .visual-copy','--base-alpha',1-documentBeat);
        style('.republic .visual-copy','transform',`translate3d(0,${documentBeat*-25}px,0)`);
        style('.republic-document','--base-alpha',ramp(p,.38,.51));
        style('.republic-document','transform',`translate3d(0,${(1-ramp(p,.38,.51))*35}px,0) rotate(${-3+p*4}deg)`);
        style('.republic-art','transform',`scale(${1.02+p*.035})`);
      } else if (scene.id === 'moon') {
        style('.moon-art','transform',`translate3d(0,${p*-24}px,0) scale(${1.02+p*.04})`);
        style('.lunar-reticle','opacity',ramp(p,.25,.6)*.7);
        style('.lunar-reticle','transform',`scale(${1.3-p*.3})`);
      } else if (scene.id === 'voices') {
        style('.march-art', '--march-drift', p);
        style('.march-date', 'transform', `translate3d(0,${p * -22}px,0)`);
      } else if (scene.id === 'dawn') {
        if (p >= .5 && lastDawnProgress < .5 && soundEnabled && audio?.context.state === 'running') playChime(146.83);
        lastDawnProgress = p;
        const opening = ramp(p, .36, .60);
        const copy = ramp(p, .53, .64);
        style('.curtain-left', 'transform', `translate3d(${-opening * 108}%,0,0)`);
        style('.curtain-right', 'transform', `translate3d(${opening * 108}%,0,0)`);
        style('.dawn-numbers', 'opacity', 1 - ramp(p,.2,.47));
        style('.dawn-numbers span:first-child', 'transform', `translate3d(${-opening * 60}px,0,0)`);
        style('.dawn-numbers span:last-child', 'transform', `translate3d(${opening * 60}px,0,0)`);
        style('.dawn-monochrome', 'opacity', 1-opening);
        style('.dawn-copy', '--base-alpha', copy);
        style('.dawn-copy', 'transform', `translate3d(0,${(1 - copy) * 25}px,0)`);
        style('.dawn-prompt', '--base-alpha', 1 - ramp(p,.2,.5));
      } else if (scene.id === 'possibility') {
        style('.future-art', 'transform', `translate3d(0,${p * -18}px,0) scale(${1.03 + p * .025})`);
      }
      cinema?.update(scene.id,p,playing && y + height * .12 >= top && y < top + sceneHeight);
    }
  }
  function schedule() { if (!pending) { pending = true; requestAnimationFrame(render); } }

  function updateWatchButton() {
    const label = playing ? (soundEnabled ? 'Pause film' : 'Enable music') : (hasPlayed ? 'Resume film' : 'Play film');
    watchButton.innerHTML = `${t(label)} <span>${t(`${timeline.at(-1).to / 60} min`)}</span>`;
  }

  function setPlaying(value, reason = '', keepMusic = false) {
    clearTimeout(scrollYieldTimer);
    scrollYieldTimer = 0;
    cancelAnimationFrame(autoFrame);
    playing = value;
    if (!playing) {
      if (!keepMusic) {
        stopMusic();
        soundEnabled = false;
      }
      cinema?.pauseMedia?.();
      soundState();
    }
    autoButton.setAttribute('aria-pressed', String(playing));
    updateWatchButton();
    autoButton.querySelector('span').textContent = t(playing ? 'Pause' : hasPlayed ? 'Resume' : 'Play');
    autoButton.querySelector('svg').innerHTML = playing ? '<path d="M7 4v12M13 4v12" fill="none" stroke-width="2"/>' : '<path d="m7 4 9 6-9 6z"/>';
    if (playing) {
      hasPlayed = true; previousTime = null; filmTime = BharatTimeline.timeAt(timeline,scrollY);
      autoFrame = requestAnimationFrame(autoStep);
      if (musicPreferred) requestMusic(!!navigator.userActivation?.isActive);
      announce('Auto-scroll started. Use Pause or scroll to pause.');
    } else if (reason) announce(reason);
  }
  function autoStep(time) {
    if (!playing || reduced || document.hidden || dialogs.some((dialog) => dialog.open)) { setPlaying(false); return; }
    const elapsed = previousTime === null ? 0 : time - previousTime;
    // Keep real time during normal rendering. Recover gently from a suspended frame.
    if (elapsed > 250) { previousTime = time; autoFrame = requestAnimationFrame(autoStep); return; }
    previousTime = time;
    filmTime = Math.min(timeline.at(-1).to, filmTime + elapsed / 1000);
    if(soundEnabled && !score.paused && score.readyState>1 && Math.abs(score.currentTime-filmTime)>1.2) score.currentTime=filmTime;
    const autoPosition = BharatTimeline.positionAt(timeline, filmTime);
    window.scrollTo({ top: autoPosition, behavior: 'instant' });
    if (filmTime >= timeline.at(-1).to) { schedule(); setPlaying(false, 'You have reached the invitation.'); return; }
    autoFrame = requestAnimationFrame(autoStep);
  }
  autoButton.addEventListener('click', () => {
    if (reduced) return;
    if (!playing && scrollY >= document.documentElement.scrollHeight - innerHeight - 2) {
      announce('The story has ended. Return to the beginning to play it again.'); return;
    }
    setPlaying(!playing, playing ? 'Auto-scroll paused.' : '');
  });
  watchButton.addEventListener('click', () => {
    if (playing && !soundEnabled) soundButton.click();
    else autoButton.click();
  });
  const pauseFromInput = () => { if (playing || scrollYieldTimer) setPlaying(false, 'Auto-scroll paused.'); };
  const resumeWhenSettled = () => {
    clearTimeout(scrollYieldTimer);
    scrollYieldTimer = setTimeout(() => {
      scrollYieldTimer = 0;
      if (!document.hidden && !reduced && !dialogs.some((dialog) => dialog.open) && scrollY < timeline.at(-1).end - 2) setPlaying(true);
    }, 1200);
  };
  const yieldToScroll = () => {
    if (!playing && !scrollYieldTimer) return;
    if (playing) setPlaying(false, '', true);
    resumeWhenSettled();
  };
  addEventListener('wheel', yieldToScroll, { passive: true });
  addEventListener('touchmove', yieldToScroll, { passive: true });
  addEventListener('keydown', (event) => {
    // Let controls own their keys: Space will dispatch a native button click on keyup.
    if (event.defaultPrevented || event.target?.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="slider"], [role="spinbutton"], [role="textbox"], [role="combobox"]')) return;
    if (event.key === ' ' && event.target?.closest('button, [role="button"]')) return;
    if (['ArrowDown','ArrowUp','PageDown','PageUp','Home','End','Tab',' '].includes(event.key)) pauseFromInput();
  });

  function applyMotion(value) {
    const readingScene = activeId ? document.getElementById(activeId) : null;
    reduced = value;
    root.classList.toggle('reduced-motion', reduced);
    motionInput.checked = reduced;
    autoButton.disabled = reduced;
    watchButton.disabled = reduced;
    autoButton.title = t(reduced ? 'Auto-scroll is disabled while reduced motion is enabled' : 'Play or pause automatic scrolling');
    if (reduced && (playing || scrollYieldTimer)) setPlaying(false);
    // Remove inline animation state so switching modes never strands faded text.
    stages.forEach((scene) => scene.querySelectorAll('[style]').forEach((node) => ['transform','opacity','filter','stroke-dashoffset','--base-alpha','--cinema-alpha','--march-drift'].forEach((property) => node.style.removeProperty(property))));
    cinema?.setReduced(reduced);
    measure();
    if (readingScene) window.scrollTo({ top: readingScene.offsetTop, behavior: 'instant' });
  }
  motionInput.addEventListener('change', () => { applyMotion(motionInput.checked); announce(reduced ? 'Reduced motion enabled. All scenes are available as static illustrations.' : 'Scroll motion enabled.'); });
  mediaMotion.addEventListener('change', (event) => applyMotion(event.matches));

  document.querySelectorAll('[data-open]').forEach((button) => button.addEventListener('click', () => {
    resumeAfterDialog = playing || Boolean(scrollYieldTimer);
    setPlaying(false);
    const dialog = document.getElementById(button.dataset.open);
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else { announce('This browser does not support the invitation panel. The invitation is at the end of the story.'); $('#invitation').scrollIntoView(); }
  }));
  dialogs.forEach((dialog) => {
    dialog.addEventListener('close', () => {
      const resume = resumeAfterDialog;
      resumeAfterDialog = false;
      if (resume && !reduced && !document.hidden) setPlaying(true);
    });
    dialog.querySelectorAll('.close-dialog').forEach((button) => button.addEventListener('click', () => dialog.close()));
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    });
  });
  document.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener('click', (event) => {
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    const resume = (playing || resumeAfterDialog || scrollYieldTimer) && !reduced && target.id !== 'invitation';
    resumeAfterDialog = false;
    setPlaying(false);
    dialogs.forEach((dialog) => { if (dialog.open) dialog.close(); });
    history.replaceState(null, '', link.hash);
    target.scrollIntoView({ behavior: resume || reduced ? 'instant' : 'smooth', block: 'start' });
    if (resume) setPlaying(true);
    // Move keyboard focus into the requested scene, preserving the native scroll.
    target.setAttribute('tabindex','-1'); target.focus({ preventScroll:true });
  }));

  if (document.fullscreenEnabled && document.documentElement.requestFullscreen) fullscreenButton.hidden = false;
  fullscreenButton.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch { announce('Fullscreen is unavailable in this browser or view. You can continue reading normally.'); }
  });
  document.addEventListener('fullscreenchange', () => {
    const label = t(document.fullscreenElement ? 'Exit fullscreen' : 'Enter fullscreen');
    fullscreenButton.setAttribute('aria-label',label); fullscreenButton.title = label; measure();
  });

  function createAudio() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) throw new Error('Audio is unavailable');
    const context = new Audio(), master = context.createGain();
    master.gain.value = 0; master.connect(context.destination);
    const drones = [110, 164.81, 220].map((frequency, index) => {
      const oscillator = context.createOscillator(), gain = context.createGain();
      oscillator.type = 'sine'; oscillator.frequency.value = frequency;
      gain.gain.value = [ .075, .035, .025 ][index];
      oscillator.connect(gain).connect(master); oscillator.start();
      return oscillator;
    });
    const length = context.sampleRate * 4, buffer = context.createBuffer(1,length,context.sampleRate);
    const data = buffer.getChannelData(0); let brown = 0;
    for (let i = 0; i < length; i++) { brown = (brown + (Math.random() * 2 - 1) * .02) / 1.02; data[i] = brown * 2; }
    const wind = context.createBufferSource(), filter = context.createBiquadFilter(), windGain = context.createGain();
    wind.buffer = buffer; wind.loop = true; filter.type = 'lowpass'; filter.frequency.value = 550;
    windGain.gain.value = .12; wind.connect(filter).connect(windGain).connect(master); wind.start();
    return { context, master, drones, buffer, filter };
  }
  function volume() { return Number(volumeInput.value) / 100; }
  function setSoundScene(id) {
    if (!audio) return;
    const {context, drones, master, buffer, filter} = audio;
    const time = context.currentTime;
    const base = {prologue:110,spark:98,threads:123.47,voices:130.81,resolve:98,dawn:146.83,republic:130.81,moon:164.81,possibility:164.81,invitation:130.81}[id] || 110;
    drones.forEach((oscillator,index) => oscillator.frequency.setTargetAtTime(base * [1,1.5,2][index],time,1.7));
    filter.frequency.setTargetAtTime(id === 'dawn' ? 1200 : id === 'spark' ? 380 : 650,time,1.2);
    // Original paper-like noise gesture, softened to avoid a startle on chapter changes.
    const rustle = context.createBufferSource(), envelope = context.createGain(), band = context.createBiquadFilter();
    rustle.buffer = buffer; band.type = 'bandpass'; band.frequency.value = id === 'dawn' ? 1600 : 950;
    envelope.gain.setValueAtTime(0,time); envelope.gain.linearRampToValueAtTime(.1,time+.2); envelope.gain.exponentialRampToValueAtTime(.0001,time+1.4);
    rustle.connect(band).connect(envelope).connect(master); rustle.start(); rustle.stop(time+1.5);
    rustle.onended = () => { rustle.disconnect(); band.disconnect(); envelope.disconnect(); };
    if (id === 'invitation' || (id === 'dawn' && reduced)) playChime(base);
  }
  function playChime(base) {
      if (!audio) return;
      const {context, master} = audio;
      const time = context.currentTime;
      [1,1.5,2].forEach((multiple,index) => {
        const tone = context.createOscillator(), gain = context.createGain();
        tone.frequency.value = base * multiple * 2; tone.type = 'sine';
        gain.gain.setValueAtTime(0,time); gain.gain.linearRampToValueAtTime(.045,time+.2+index*.2); gain.gain.exponentialRampToValueAtTime(.0001,time+3);
        tone.connect(gain).connect(master); tone.start(); tone.stop(time+3.1);
        tone.onended = () => { tone.disconnect(); gain.disconnect(); };
      });
  }
  score.addEventListener('timeupdate', () => { score.dataset.position=score.currentTime.toFixed(2); });
  score.addEventListener('playing', () => { score.dataset.state='playing'; });
  score.addEventListener('pause', () => { score.dataset.state='paused'; });
  score.addEventListener('error', () => { score.dataset.state='error';score.dataset.error=String(score.error?.code||'unknown'); });
  function startMusic() {
    const request = ++musicRequest;
    musicWanted = true;
    if (!score.hasAttribute('src')) {
      score.addEventListener('loadedmetadata', () => {
        score.dataset.duration=String(score.duration);
        const position=playing ? filmTime : BharatTimeline.timeAt(timeline,scrollY);
        if(Math.abs(score.currentTime-position)>.3) score.currentTime=position;
      }, {once:true});
      score.src=assetURL(score.dataset.src);score.load();
    }
    score.volume=volume();
    const position=timeline.length ? BharatTimeline.timeAt(timeline,scrollY) : 0;
    try { if(Math.abs(score.currentTime-position)>.3) score.currentTime=position; } catch {}
    return score.play().then(() => {
      // A slow first play can settle after Pause, navigation, or a hidden tab.
      if (!musicWanted || document.hidden) score.pause();
    }).catch((error) => {
      // pause() normally aborts an outstanding play(); that is not a playback error.
      if (request === musicRequest && musicWanted && !document.hidden) throw error;
    });
  }
  function stopMusic() {
    musicWanted = false;
    musicRequest++;
    score.pause();
    if (audio) audio.master.gain.setTargetAtTime(0,audio.context.currentTime,.08);
  }
  function soundState() {
    updateWatchButton();
    soundButton.setAttribute('aria-pressed',String(soundEnabled));
    soundButton.querySelector('span').textContent = t(soundEnabled ? 'Music on' : musicPreferred ? 'Tap sound' : 'Music off');
    soundButton.setAttribute('aria-label',t(soundEnabled ? 'Mute music' : 'Enable music'));
    soundButton.querySelector('svg').innerHTML=soundEnabled ? '<path d="m9 4-4 4H2v4h3l4 4zM13 7q4 3 0 6M15 4q7 6 0 12"/>' : '<path d="m9 4-4 4H2v4h3l4 4zM13 7l5 6m0-6-5 6"/>';
  }
  function setMusicPreference(value) {
    musicPreferred = value;
    // Keep the current reader's mute choice without carrying it into future visits.
  }

  function requestMusic(userGesture = false) {
    if (!musicPreferred || document.hidden || (needsGesture && !userGesture)) return;
    // Start the media element inside a trusted click whenever the browser needs one.
    const playback = startMusic();
    const request = musicRequest;
    if (userGesture) {
      // Effects are optional. A suspended Web Audio context must not block the score.
      try {
        audio ||= createAudio();
        audio.context.resume().then(() => {
          if (soundEnabled && musicWanted && !document.hidden) {
            audio.master.gain.setTargetAtTime(volume()*.15,audio.context.currentTime,.15);
            setSoundScene(activeId);
          }
        }).catch(() => {});
      } catch {}
    }
    playback.then(() => {
      if (request !== musicRequest || !musicWanted || document.hidden) return;
      needsGesture = false;
      soundEnabled = true;
      if (audio?.context.state === 'running') audio.master.gain.setTargetAtTime(volume()*.15,audio.context.currentTime,.15);
      soundState();
    }).catch((error) => {
      if (request !== musicRequest) return;
      soundEnabled = false;
      needsGesture = error.name === 'NotAllowedError';
      soundState();
      if (userGesture && !needsGesture) announce('Music could not start. Tap sound to retry.');
    });
  }

  soundButton.addEventListener('click', () => {
    if (soundEnabled) {
      setMusicPreference(false);
      stopMusic();
      soundEnabled = false;
      soundState();
      announce('Music muted.');
      return;
    }
    setMusicPreference(true);
    requestMusic(true);
  });
  document.addEventListener('click', (event) => {
    if (!event.isTrusted || !playing || soundEnabled || !musicPreferred) return;
    if (event.target.closest('a, [data-open], #sound, #watch-story, #autoscroll, input, label')) return;
    requestMusic(true);
  });
  volumeInput.addEventListener('input', () => {
    score.volume=volume();
    if(audio && soundEnabled && musicWanted && !document.hidden) audio.master.gain.setTargetAtTime(volume()*.15,audio.context.currentTime,.1);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      resumeOnReturn = playing || Boolean(scrollYieldTimer);
      setPlaying(false);
      audio?.context.suspend().catch(() => {});
    } else if (resumeOnReturn && !reduced && !dialogs.some((dialog) => dialog.open)) {
      resumeOnReturn = false;
      audio?.context.resume().catch(() => {});
      setPlaying(true);
    }
  });
  addEventListener('pagehide', () => { setPlaying(false); if (audio) audio.context.suspend().catch(() => {}); });
  addEventListener('scroll', () => {
    schedule();
    if (scrollYieldTimer) resumeWhenSettled();
  }, { passive: true });
  addEventListener('resize', () => {
    const previous = {...readingPosition};
    measure();
    if (playing) window.scrollTo({top:BharatTimeline.positionAt(timeline,filmTime),behavior:'instant'});
    else {
      const target = metrics.find(({scene}) => scene.id === previous.id);
      if (target) window.scrollTo({top:target.top+target.height*previous.fraction,behavior:'instant'});
    }
  }, { passive: true });
  // The colour change uses an opacity crossfade; the grayscale filter itself stays static.
  const monochrome = $('.dawn-art').cloneNode(true);
  monochrome.className = 'art dawn-monochrome';
  monochrome.setAttribute('aria-hidden','true');
  monochrome.querySelector('img').alt = '';
  $('.dawn-art').after(monochrome);
  const loadArtwork = (scene) => {
    scene.querySelectorAll('[data-srcset]').forEach((source) => { source.srcset = assetURL(source.dataset.srcset); source.removeAttribute('data-srcset'); });
    scene.querySelectorAll('img[data-src]').forEach((img) => {
      const frame=img.closest('.memory-frame');
      const ready=()=>frame?.classList.add('is-ready');
      img.addEventListener('load',ready,{once:true});
      img.addEventListener('error', () => {
        if (img.dataset.retried) { img.classList.add('asset-error'); return; }
        img.dataset.retried = 'true';
        // Recover a missing responsive derivative using the locally bundled master.
        img.parentElement.querySelectorAll('source').forEach((source) => source.removeAttribute('srcset'));
        img.src = img.src;
      });
      img.src = assetURL(img.dataset.src); img.removeAttribute('data-src');
      if(img.complete && img.naturalWidth) ready();
    });
    scene.classList.add('art-loaded');
  };
  if ('IntersectionObserver' in window) {
    const assets = new IntersectionObserver((entries) => entries.forEach(({target,isIntersecting}) => {
      if (isIntersecting) { loadArtwork(target); assets.unobserve(target); }
    }), { rootMargin:'120% 0px' });
    scenes.forEach((scene) => assets.observe(scene));
    const near = new IntersectionObserver((entries) => entries.forEach(({target,isIntersecting}) => target.classList.toggle('is-near',isIntersecting)), { rootMargin:'50% 0px' });
    scenes.forEach((scene) => near.observe(scene));
  } else scenes.forEach(loadArtwork);
  cinema=window.BharatCinema?.create(scenes,assetURL) || null;
  document.body.classList.add('enhanced');
  applyMotion(reduced);
  const freshStart = !performance.getEntriesByType('navigation').some(entry => entry.type === 'back_forward');
  soundState();
  if (freshStart && !reduced) {
    const chapter = scenes.find((scene) => location.hash === `#${scene.id}`);
    if (chapter) window.scrollTo({top:chapter.offsetTop,behavior:'instant'});
    if ((!location.hash || chapter) && chapter?.id !== 'invitation') {
      if (document.hidden) resumeOnReturn = true;
      else setPlaying(true);
    }
  }
  addEventListener('bharat-languagechange', () => { updateWatchButton(); measure(); });
  window.BharatLanguage?.apply();
  document.fonts.ready.then(measure);
  addEventListener('load', measure, { once: true });
})();
