/* Original scenic drawings. All environmental motion shares the native scroll clock. */
window.BharatStagecraft = {
  create(scenes) {
    const drawings = new Map();
    const wrap = (content, cls, viewBox='0 0 1000 1000') => {
      const node=document.createElement('div');node.className='scenic-object '+cls;node.setAttribute('aria-hidden','true');
      node.innerHTML=`<svg viewBox="${viewBox}" fill="none" xmlns="http://www.w3.org/2000/svg">${content}</svg>`;return node;
    };
    // A hand-drawn solar instrument; intentionally not an official emblem.
    const spokes=Array.from({length:48},(_,i)=>{
      const a=i*Math.PI/24, inner=i%2?286:263,outer=i%4?307:329;
      return `<path d="M${500+Math.cos(a)*inner} ${500+Math.sin(a)*inner}L${500+Math.cos(a)*outer} ${500+Math.sin(a)*outer}"/>`;
    }).join('');
    const orbit=`<g class="solar-lines"><circle cx="500" cy="500" r="287"/><circle cx="500" cy="500" r="304"/><circle cx="500" cy="500" r="329" stroke-dasharray="1 11"/>${spokes}<path d="M70 500h860M500 70v860M196 196l608 608M196 804l608-608" opacity=".35"/><path d="M95 626Q500 240 905 626M152 710Q500 395 848 710" opacity=".4"/></g>`;
    const clouds=`<g class="cloud-contours"><path d="M-40 757C39 736 78 749 109 722S181 671 230 705C251 642 326 639 361 677C404 632 477 645 495 699C548 679 605 706 620 748C691 716 738 741 775 724C834 652 899 697 913 732C963 719 1007 739 1040 773V1040H-40Z" fill="currentColor"/><path d="M-20 782C50 761 84 784 127 747S208 714 234 738C269 680 323 691 362 715C408 670 459 687 480 728C541 706 581 740 614 773M677 771C731 749 765 769 799 742S865 722 902 758L1016 785M-20 810Q67 788 130 807T277 794T421 811T590 802M685 812Q751 789 802 810T968 808" stroke="var(--patina)" opacity=".23"/></g>`;
    const birds=`<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M99 222q18-13 32 1q10-21 33-22M202 140q14-10 24 1q8-16 25-17M280 230q21-17 38-2q11-21 35-25"/><path d="M124 230l9-7 8 2M218 146l9-5 6 1" opacity=".5"/></g>`;
    scenes.forEach(scene=>{
      const stage=scene.querySelector('.scene-stage');if(!stage)return;
      let object;
      if(scene.id==='prologue') {
        object=wrap(orbit,'heritage-sky');stage.append(object);
        stage.append(wrap(clouds,'engraved-clouds'));
        stage.append(wrap(birds,'migratory-flight'));
        const title=scene.querySelector('h1');
        title.setAttribute('aria-label','Bharat');
        title.innerHTML='<span class="title-ink" aria-hidden="true">BHARAT<span class="title-period">.</span></span>';
        const time=document.createElement('div');time.className='opening-chronology';time.setAttribute('aria-hidden','true');
        time.innerHTML='<span>1857</span><i><b></b></i><span data-scenic-text="Today">Today</span>';stage.append(time);
      }
      if(scene.id==='threads') object=wrap('<g stroke="currentColor"><circle cx="740" cy="600" r="200"/><circle cx="740" cy="600" r="194" opacity=".4"/><path d="M740 388v424M528 600h424M590 450l300 300M590 750l300-300M660 412l160 376M552 520l376 160M552 680l376-160M660 788l160-376"/><path d="M740 600C420 597 580 905 160 824S210 405 10 430" stroke-width="1.8"/></g>','cotton-filament');
      if(scene.id==='voices') object=wrap('<g stroke="currentColor"><path d="M-50 715Q70 677 180 712T410 710T660 712T1040 695M-50 734Q70 696 180 731T410 729T660 731T1040 714M-50 759Q70 721 180 756T410 754T660 756T1040 739M-50 790Q70 752 180 787T410 785T660 787T1040 770"/><path d="M80 746l38-5m210 35 52-1m280-30 31 4m115-37 27-1" stroke-width="3"/></g>','salt-tides');
      if(scene.id==='resolve') object=wrap('<g stroke="currentColor" stroke-width="2"><path d="M90 90h65M90 90v65M910 90h-65M910 90v65M90 910h65M90 910v-65M910 910h-65M910 910v-65"/><path d="M75 496h45m-22-22v44M880 496h45m-22-22v44"/><path d="M210 812h570m-570 7h565m-560 7h550" opacity=".5"/></g>','press-impression');
      if(scene.id==='dawn') object=wrap('<path class="dawn-seam-line" pathLength="1" d="M503-30l-8 89 13 67-12 90 8 83-14 97 18 93-12 92 10 106-18 97 15 92-8 90 10 74" stroke="currentColor" stroke-width="1.4"/><ellipse cx="500" cy="520" rx="2" ry="170" fill="currentColor" opacity=".3"/>','midnight-seam');
      if(scene.id==='moon'||scene.id==='possibility') {
        const stars=Array.from({length:30},(_,i)=>`<circle cx="${35+(i*137)%930}" cy="${65+(i*79)%440}" r="${i%7===0?1.8:.8}" fill="currentColor" opacity="${.3+(i%4)*.15}"/>`).join('');
        object=wrap(`<g stroke="currentColor" stroke-width=".7"><path pathLength="1" class="trajectory" d="M-120 810Q310-130 1110 230"/><path d="M-120 822Q310-118 1110 242" opacity=".25"/><circle cx="745" cy="166" r="26"/><path d="M745 128v76m-38-38h76" opacity=".5"/></g>${stars}`,'celestial-drawing');
      }
      if(object && scene.id!=='prologue')stage.append(object);
      if(object) drawings.set(scene.id,{object,stage});
    });
    return {
      update(id,p) {
        const item=drawings.get(id);if(!item)return;
        const {object,stage}=item;
        if(id==='prologue') {
          object.style.transform=`translate3d(${p*-12}px,${p*-50}px,0) rotate(${p*7}deg)`;
          stage.querySelector('.engraved-clouds').style.transform=`translate3d(${p*-18}px,${p*110}px,0)`;
          stage.querySelector('.migratory-flight').style.transform=`translate3d(${p*85}px,${p*-45}px,0)`;
          stage.querySelector('.opening-chronology b').style.transform=`scaleX(${.08+p*.92})`;
        } else {
          object.style.transform=`translate3d(${(p-.5)*18}px,${p*-28}px,0) rotate(${id==='threads'?p*8:0}deg)`;
          if(id==='dawn') {
            object.style.opacity=String(Math.max(0,1-Math.abs(p-.46)*4));
            object.querySelector('.dawn-seam-line').style.strokeDashoffset=String(1-Math.min(1,p*2.5));
          }
          const trajectory=object.querySelector('.trajectory');if(trajectory)trajectory.style.strokeDashoffset=String(1-p);
        }
      },
      setReduced(value) { drawings.forEach(({stage})=>stage.classList.toggle('scenery-still',value)); }
    };
  }
};
