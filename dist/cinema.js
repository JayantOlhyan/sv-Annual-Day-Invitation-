/* GSAP sequences share the story's scroll clock; they never capture wheel/touch input. */
window.BharatCinema = {
  create(scenes, assetURL) {
    const entries = new Map();
    const scenery=window.BharatStagecraft?.create(scenes);
    const camera=window.BharatCamera?.create(scenes);
    const gsap = window.gsap;
    if (!gsap) return { update() {}, setReduced() {} };
    document.documentElement.dataset.motionEngine = 'gsap-' + gsap.version;
    const reducedData = matchMedia('(prefers-reduced-data: reduce)');
    const clipsByScene = new Map();
    let activeClip = null;
    const pauseMedia = () => {
      if (!activeClip) return;
      const { video } = activeClip;
      activeClip = null;
      video.pause();
    };
    for (const scene of scenes) {
      const clips = [...scene.querySelectorAll('video[data-motion-src]')].map((video) => {
        const clip = {
          video,
          start: Number(video.dataset.playFrom),
          stop: Number(video.dataset.playUntil ?? 1),
          resetBefore: Number(video.dataset.resetBefore ?? video.dataset.playFrom),
          failed: false,
        };
        video.addEventListener('playing', () => {
          const showFrame = () => {
            if (activeClip !== clip || clip.failed) return;
            video.classList.add('has-frame');
            video.closest('.memory-frame')?.classList.add('is-ready');
          };
          if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(showFrame);
          else showFrame();
        });
        video.addEventListener('error', () => {
          clip.failed = true;
          video.classList.remove('has-frame');
          if (activeClip === clip) pauseMedia();
        });
        return clip;
      });
      if (clips.length) clipsByScene.set(scene.id, clips);
    }
    const updateClips = (id, progress, guided) => {
      const clips = clipsByScene.get(id);
      if (!clips) return;
      const useMotion = guided && !navigator.connection?.saveData && !reducedData.matches;
      const next = useMotion ? clips.find((clip) => !clip.failed && progress >= clip.start && progress <= clip.stop) : null;
      if (activeClip && activeClip !== next && clips.includes(activeClip)) pauseMedia();
      for (const {video, resetBefore} of clips) {
        if (progress <= resetBefore && video.currentTime > 0 && video !== activeClip?.video) {
          video.classList.remove('has-frame');
          video.currentTime = 0;
        }
      }
      // Preload the first cue as its scene approaches. A following cue can load at its own start.
      const incoming = next || (useMotion ? clips[0] : null);
      if (incoming && !incoming.failed && !incoming.video.hasAttribute('src')) {
        incoming.video.src = assetURL(incoming.video.dataset.motionSrc);
      }
      if (!next || activeClip === next || next.video.ended) return;
      pauseMedia();
      const {video} = next;
      activeClip = next;
      video.play().catch((error) => {
        if (error.name === 'AbortError') return;
        next.failed = true;
        video.classList.remove('has-frame');
        if (activeClip === next) pauseMedia();
      });
    };
    scenes.forEach((scene) => {
      const sequence = scene.querySelector('.memory-sequence');
      const finale = scene.querySelector('.curtain-finale');
      if (!sequence && !finale) return;
      const tl = gsap.timeline({paused:true,defaults:{ease:'power2.inOut'}});
      if (finale) tl.fromTo(finale,{xPercent:5,scale:1.025},{xPercent:0,scale:1,duration:1,ease:'none'},0);
      if (scene.id === 'spark') {
        const rider = sequence.querySelector('[data-asset="resistance-rider"]');
        const start = Number(rider.dataset.start);
        tl.to(scene.querySelector('.chapter-intro'), {'--base-alpha':0,y:-18,duration:.14}, .15);
        tl.fromTo(scene.querySelector('.spark-narrative'), {'--base-alpha':0,y:12}, {'--base-alpha':1,y:0,duration:.12}, .25);
        tl.to(scene.querySelector('.spark-narrative'), {'--base-alpha':0,y:-12,duration:.13}, .47);
        tl.to(scene.querySelector('.scene-footnote'), {opacity:0,duration:.14}, start);
        tl.fromTo(rider, {opacity:0}, {opacity:1,duration:.25,ease:'sine.inOut'}, start);
        tl.fromTo(rider.querySelector('figcaption'), {opacity:0,y:8}, {opacity:1,y:0,duration:.18}, .56);
      }
      const frames = sequence && scene.id !== 'spark' ? [...sequence.querySelectorAll('.memory-frame:not([data-static])')] : [];
      frames.forEach((frame,index) => {
        const start = Number(frame.dataset.start);
        const dissolve = Number(frame.dataset.dissolve);
        const direction = frame.dataset.direction === 'left' ? -1 : 1;
        if (dissolve) {
          tl.to(frame,{opacity:1,duration:dissolve,ease:'sine.inOut'},start);
        } else {
          tl.set(frame,{xPercent:direction*24,x:0,rotation:direction*.65,opacity:0},0);
          tl.fromTo(frame,{xPercent:direction*24,x:0,rotation:direction*.65,opacity:0},{xPercent:0,rotation:0,opacity:1,duration:.16,ease:'sine.inOut',immediateRender:false},start);
        }
        tl.fromTo(frame.querySelector('picture'),{scale:1.065,xPercent:direction*2},{scale:1.015,xPercent:-direction*1,duration:Math.max(.2,1-start),ease:'none',immediateRender:false},start);
        tl.set(frame.querySelector('figcaption'),{y:18,opacity:0},0);
        // Let the picture arrive first; words resolve after its movement settles.
        tl.fromTo(frame.querySelector('figcaption'),{y:18,opacity:0},{y:0,opacity:1,duration:.07,ease:'power2.out',immediateRender:false},start+(dissolve ? dissolve*.75 : .10));
        if (scene.id==='dawn' && index===0) {
          tl.to(frame.querySelector('figcaption'),{opacity:0,duration:.10},.34);
          tl.to(frame,{opacity:0,duration:.21},.36);
        }
      });
      if (frames.length) {
        const first=Number(frames[0].dataset.start);
        const notes=scene.querySelectorAll('.scene-footnote,.ink-annotation,.voices-note,.object-caption,.scene-year,.landscape-labels,.future-date');
        if(notes.length) tl.to(notes,{opacity:0,duration:.12},Math.max(0,first-.06));
        if(scene.id==='dawn') tl.to(scene.querySelector('.dawn-prompt'),{'--cinema-alpha':0,duration:.15},.28);
        if(scene.id==='threads'||scene.id==='voices') {
          const copy=scene.querySelector(scene.id==='threads'?'.visual-copy':'.voices-copy');
          tl.to(copy,{opacity:0,y:-12,duration:scene.id==='voices' ? .17 : .10},Math.max(0,first-.04));
        }
        if(scene.id==='dawn') tl.to(scene.querySelector('.dawn-copy'),{'--cinema-alpha':0,duration:.13},.73);
        if(scene.id==='republic') {
          tl.to(scene.querySelector('.visual-copy'),{'--cinema-alpha':0,duration:.1},first);
          tl.to(scene.querySelector('.republic-document'),{'--cinema-alpha':0,duration:.14},first-.09);
        }
        if(scene.id==='resolve') {
          tl.to(scene.querySelectorAll('.broadside,.resolve-edition,.editorial-note'),{opacity:0,duration:.22},first-.08);
        }
        if(scene.id==='possibility') tl.to(scene.querySelector('.future-copy'),{opacity:0,duration:.16},first-.02);
      }
      // Make the timeline's unit interval explicit, irrespective of the final tween's length.
      const clock={value:0};tl.to(clock,{value:1,duration:1,ease:'none'},0);
      tl.progress(0);
      entries.set(scene.id,{tl,sequence,stage:scene.querySelector('.scene-stage'),scene});
    });
    return {
      pauseMedia,
      update(id,progress,guided) {
        scenery?.update(id,progress);
        camera?.update(id,progress);
        entries.get(id)?.tl.time(progress,true);
        updateClips(id,progress,guided);
        const entry=entries.get(id);
        const scene=entry?.scene || scenes.find(scene=>scene.id===id);
        const fallback=scene?.querySelector('.reading-copy');
        if(fallback && !matchMedia('(max-width:700px), (orientation:landscape) and (max-height:500px)').matches) {
          const readable = [...scene.querySelectorAll('.chapter-intro,.spark-narrative,.visual-copy,.voices-copy,.broadside,.dawn-copy,.republic-document,.future-copy,.memory-frame figcaption')].some(node=>{
            let alpha=1;
            for(let el=node;el && el!==scene;el=el.parentElement){
              const css=getComputedStyle(el);
              if(css.display==='none'||css.visibility==='hidden') return false;
              alpha*=Number(css.opacity);
            }
            return alpha>.65 && node.textContent.trim();
          });
          fallback.classList.toggle('is-needed',!readable);
        }
      },
      setReduced(value) {
        if (value) pauseMedia();
        scenery?.setReduced(value); camera?.setReduced(value);
        entries.forEach(({tl,sequence,stage,scene})=>{
          tl.time(0,true);
          if(sequence) (value ? scene : stage).append(sequence);
        });
      }
    };
  }
};
