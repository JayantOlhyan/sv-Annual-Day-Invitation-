/* GSAP sequences share the story's scroll clock; they never capture wheel/touch input. */
window.BharatCinema = {
  create(scenes, assetURL) {
    const entries = new Map();
    const scenery=window.BharatStagecraft?.create(scenes);
    const camera=window.BharatCamera?.create(scenes);
    const gsap = window.gsap;
    if (!gsap) return { update() {}, setReduced() {} };
    document.documentElement.dataset.motionEngine = 'gsap-' + gsap.version;
    const riderVideo = scenes.find((scene) => scene.id === 'spark')?.querySelector('video');
    const reducedData = matchMedia('(prefers-reduced-data: reduce)');
    let riderRequested = false, riderFailed = false;
    const pauseMedia = () => {
      if (!riderRequested) return;
      riderRequested = false;
      riderVideo.pause();
    };
    if (riderVideo) {
      riderVideo.addEventListener('playing', () => {
        const showFrame = () => {
          if (riderFailed) return;
          riderVideo.classList.add('has-frame');
          riderVideo.closest('.memory-frame').classList.add('is-ready');
        };
        if (riderVideo.requestVideoFrameCallback) riderVideo.requestVideoFrameCallback(showFrame);
        else showFrame();
      });
      riderVideo.addEventListener('error', () => {
        riderFailed = true;
        riderVideo.classList.remove('has-frame');
      });
    }
    const updateRider = (progress, guided) => {
      if (!riderVideo || riderFailed) return;
      const useVideo = guided && !navigator.connection?.saveData && !reducedData.matches;
      if (useVideo && !riderVideo.hasAttribute('src')) {
        riderVideo.src = assetURL(riderVideo.dataset.src);
      }
      if (!useVideo || progress < .5) {
        pauseMedia();
        if (progress < .44 && riderVideo.currentTime > 0) {
          riderVideo.classList.remove('has-frame');
          riderVideo.currentTime = 0;
        }
        return;
      }
      if (riderRequested || riderVideo.ended) return;
      riderRequested = true;
      riderVideo.play().catch((error) => {
        if (error.name !== 'AbortError') riderFailed = true;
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
      const frames = sequence && scene.id !== 'spark' ? [...sequence.querySelectorAll('.memory-frame')] : [];
      frames.forEach((frame,index) => {
        const start = Number(frame.dataset.start);
        const direction = frame.dataset.direction === 'left' ? -1 : 1;
        tl.set(frame,{xPercent:direction*24,x:0,rotation:direction*.65,opacity:0},0);
        tl.fromTo(frame,{xPercent:direction*24,x:0,rotation:direction*.65,opacity:0},{xPercent:0,rotation:0,opacity:1,duration:.16,ease:'sine.inOut',immediateRender:false},start);
        tl.fromTo(frame.querySelector('picture'),{scale:1.065,xPercent:direction*2},{scale:1.015,xPercent:-direction*1,duration:Math.max(.2,1-start),ease:'none',immediateRender:false},start);
        tl.set(frame.querySelector('figcaption'),{y:18,opacity:0},0);
        // Let the picture arrive first; words resolve after its movement settles.
        tl.fromTo(frame.querySelector('figcaption'),{y:18,opacity:0},{y:0,opacity:1,duration:.07,ease:'power2.out',immediateRender:false},start+.10);
        if (scene.id==='dawn' && index===0) {
          tl.to(frame.querySelector('figcaption'),{opacity:0,duration:.06},.34);
          tl.to(frame,{opacity:0,duration:.10},.40);
        }
      });
      if (frames.length) {
        const first=Number(frames[0].dataset.start);
        const notes=scene.querySelectorAll('.scene-footnote,.ink-annotation,.voices-note,.object-caption,.scene-year,.landscape-labels,.future-date');
        if(notes.length) tl.to(notes,{opacity:0,duration:.10},first+.08);
        if(scene.id==='dawn') tl.to(scene.querySelector('.dawn-prompt'),{'--cinema-alpha':0,duration:.1},first+.06);
        if(scene.id==='threads'||scene.id==='voices') {
          const copy=scene.querySelector(scene.id==='threads'?'.visual-copy':'.voices-copy');
          tl.to(copy,{opacity:0,y:-12,duration:.10},Math.max(0,first-.04));
        }
        if(scene.id==='dawn') tl.to(scene.querySelector('.dawn-copy'),{'--cinema-alpha':0,duration:.10},.72);
        if(scene.id==='republic') {
          tl.to(scene.querySelector('.visual-copy'),{'--cinema-alpha':0,duration:.1},first);
          tl.to(scene.querySelector('.republic-document'),{'--cinema-alpha':0,duration:.1},first+.02);
        }
        if(scene.id==='resolve') tl.to(scene.querySelector('.broadside'),{opacity:0,duration:.16},first+.13);
        if(scene.id==='possibility') tl.to(scene.querySelector('.future-copy'),{opacity:0,duration:.14},first+.15);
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
        if (id === 'spark') updateRider(progress,guided);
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
