(() => {
  'use strict';
  const CONFIG = window.PORTFOLIO_CONFIG;
  const CHAPTERS = window.PORTFOLIO_CHAPTERS;
  if (!CONFIG || !Array.isArray(CHAPTERS)) {
    console.error('Missing content.js');
    return;
  }

  const $ = id => document.getElementById(id);
  const clamp = (x, a=0, b=1) => Math.max(a, Math.min(b, x));
  const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 721px)');
  const home = $('home');
  const collection = $('collection');
  const viewport = $('collectionViewport');
  const charms = $('charms');
  const chapterDialog = $('chapterDialog');
  const storySheet = $('storySheet');
  const storyScroller = $('storyScroller');
  const storyContent = $('storyContent');
  const stage = $('clickToClose');
  const stageArtwork = $('stageArtwork');
  const stageImage = $('stageImage');
  const aboutDialog = $('aboutDialog');
  const buttons = [];
  const introAnimations = new Set();
  let current = -1;
  let transitioning = false;
  let starting = true;
  let focusBeforeOpen = null;

  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const nr = number => String(number).padStart(2, '0');
  const chapterHash = number => '#chapter-' + nr(number);
  const hashIndex = () => {
    const match = /^#chapter-(\d{2})$/.exec(location.hash);
    if (!match) return -1;
    const index = Number(match[1]) - 1;
    return index >= 0 && index < CHAPTERS.length ? index : -1;
  };
  function announce(message) { $('liveAnnouncement').textContent = message; }
  function updateHash(index, replace = false) {
    const hash = index < 0 ? '#home' : chapterHash(index + 1);
    try {
      if (replace) history.replaceState({chapter:index}, '', hash);
      else history.pushState({chapter:index}, '', hash);
    } catch {
    }
  }

  document.title = CONFIG.words.join('');
  document.querySelectorAll('[data-person-name]').forEach(el => el.textContent = CONFIG.name.toUpperCase());
  const themeToggle = $('themeToggle');
  const root = document.documentElement;
  function applyTheme(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    themeToggle.setAttribute('aria-checked', String(dark));
    themeToggle.title = dark ? 'Passer en mode jour' : 'Passer en mode nuit';
    document.querySelector('meta[name="theme-color"]').content =
      getComputedStyle(root).getPropertyValue('--paper').trim();
  }
  applyTheme(root.dataset.theme === 'dark');
  themeToggle.addEventListener('click', () => {
    applyTheme(root.dataset.theme !== 'dark');
    try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch {}
  });
  $('firstWord').textContent = CONFIG.words[0];
  $('lastWord').textContent = CONFIG.words[1];
  document.querySelector('.title-pair').setAttribute('aria-label', document.title);
  $('emailLink').href = 'mailto:' + CONFIG.email;
  $('aboutText').replaceChildren(...CONFIG.about.map(paragraph => {
    const p = document.createElement('p');
    p.textContent = paragraph;
    return p;
  }));

  CHAPTERS.forEach((chapter, index) => {
    const slot = document.createElement('li');
    slot.className = 'charm-slot';
    slot.dataset.index = String(index);
    const constellation = [
      [16, 24, 110, 167, 11.3],
      [41, 17, 147, 215, 14.7],
      [65, 20, 119, 185, 12.7],
      [88, 34, 115, 168, 11.5],
      [83, 71, 124, 183, 12.7],
      [61, 80, 134.55, 188.6, 12.88],
      [33, 79, 122, 185, 12.6],
      [11, 62, 116, 164, 11.3]
    ];

    slot.style.setProperty('--stone-x', `${constellation[index][0]}%`);
    slot.style.setProperty('--stone-y', `${constellation[index][1]}%`);

    const [, , minSize, maxSize, vwSize] = constellation[index];

    slot.style.setProperty(
      '--stone-size',
      `calc(clamp(${minSize}px, ${vwSize}vw, ${maxSize}px) * 1.188)`
    );
    slot.style.setProperty('--float-delay', `${index * -.7}s`);
    slot.style.setProperty('--float-duration', `${5.6 + (index % 3) * .5}s`);
    slot.innerHTML = `
      <button class="charm-button" type="button" aria-label="Ouvrir le chapitre ${nr(index+1)} : ${escapeHTML(chapter.label)}" aria-haspopup="dialog">
        <span class="charm-float"><span class="charm-motion"><img class="charm-image" src="${escapeHTML(chapter.asset)}" alt="" draggable="false" decoding="async"></span></span>
        <span class="charm-label">${escapeHTML(chapter.label)}</span>
      </button>`;
    const button = slot.querySelector('button');
    button.dataset.index = String(index);
    button.addEventListener('click', () => {
      if (!starting) {
        if (chapterDialog.open) switchChapter(index);
        else openChapter(index);
      }
    });
    button.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch') return;
      $('chapterNameHover').textContent = chapter.label;
      $('aboutFromHeader').classList.add('is-charm-hover');
      $('footnoteHelper').textContent = `OUVRIR ${nr(index+1)} — ${chapter.label.toUpperCase()}`;
    });
    button.addEventListener('pointerleave', () => {
      $('aboutFromHeader').classList.remove('is-charm-hover');
      $('chapterNameHover').textContent = '';
      $('footnoteHelper').textContent = '';
    });
    button.addEventListener('focus', () => {
      $('chapterNameHover').textContent = chapter.label;
      $('footnoteHelper').textContent = `OUVRIR ${nr(index+1)} — ${chapter.label.toUpperCase()}`;
    });
    button.addEventListener('blur', () => {
      $('chapterNameHover').textContent = '';
      $('footnoteHelper').textContent = '';
    });
    charms.append(slot);
    buttons.push(button);
  });

  function finishHomeIntro(overlay) {
    collection.classList.remove('is-booting');
    collection.style.opacity = '1';
    for (const word of collection.querySelectorAll('.word')) word.style.opacity = '';
    for (const slot of collection.querySelectorAll('.charm-slot')) {
      slot.style.opacity = '';
      slot.style.transform = '';
    }
    overlay?.remove();
    home.classList.add('intro-complete');
    starting = false;
    for (const button of buttons) button.removeAttribute('aria-disabled');
  }
  async function beginIntro() {
    if (reduce.matches || hashIndex() >= 0) { finishHomeIntro(); return; }
    buttons.forEach(button => button.setAttribute('aria-disabled', 'true'));
    home.classList.add('intro-running');
    collection.classList.remove('is-booting');
    collection.style.opacity = '0';
    const play = (element, frames, options) => {
      const animation = element.animate(frames, {
        fill:'both',easing:'cubic-bezier(.22,.8,.25,1)',...options
      });
      introAnimations.add(animation);
      return animation.finished.catch(()=>{});
    };
    try {
      await Promise.race([document.fonts.ready, pause(850)]);
      await Promise.race([
        Promise.all(buttons.map(button=>button.querySelector('img').decode().catch(()=>{}))),pause(850)
      ]);
      if (reduce.matches) return;
      const stones = [...charms.children];
      const words = [$('firstWord'), $('lastWord')];
      const bounds = collection.getBoundingClientRect();
      const cx = bounds.left + bounds.width / 2;
      const cy = bounds.top + bounds.height / 2;
      const rects = stones.map(stone=>stone.getBoundingClientRect());
      const wordRects = words.map(word=>word.getBoundingClientRect());
      const transformAt = (rect,x,y,scale=1,rotation=0) =>
        `translate(${x-rect.left-rect.width/2}px,${y-rect.top-rect.height/2}px) rotate(${rotation}deg) scale(${scale})`;
      stones.forEach(stone=>{stone.style.opacity='0';});
      collection.style.opacity='1';
      await Promise.all(words.map(word=>play(word,[{opacity:0},{opacity:1}],{duration:320})));
      await pause(650);
      if (reduce.matches) return;

      const titleScale=.85, stoneScale=.65, titleGap=32, stoneGap=14;
      const naturalWidth=wordRects.reduce((sum,rect)=>sum+rect.width*titleScale,0)
        +rects.reduce((sum,rect)=>sum+rect.width*stoneScale,0)
        +titleGap*2+stoneGap*(rects.length-1);
      const fit=Math.min(1,Math.max(1,bounds.width-32)/naturalWidth);
      let cursor=cx-naturalWidth*fit/2;
      const split=[];
      split[0]=transformAt(wordRects[0],cursor+wordRects[0].width*titleScale*fit/2,cy,titleScale*fit);
      cursor+=(wordRects[0].width*titleScale+titleGap)*fit;
      const line=rects.map(rect=>{
        const position=transformAt(rect,cursor+rect.width*stoneScale*fit/2,cy,stoneScale*fit);
        cursor+=(rect.width*stoneScale+stoneGap)*fit;
        return position;
      });
      cursor+=(titleGap-stoneGap)*fit;
      split[1]=transformAt(wordRects[1],cursor+wordRects[1].width*titleScale*fit/2,cy,titleScale*fit);
      await Promise.all([
        ...words.map((word,i)=>play(word,[{transform:'none'},{transform:split[i]}],{duration:650})),
        ...stones.map((stone,i)=>play(stone,[
          {opacity:0,transform:transformAt(rects[i],cx,cy,.2)},
          {opacity:1,transform:transformAt(rects[i],cx,cy,.45),offset:.22},
          {opacity:1,transform:line[i]}
        ],{duration:650,delay:Math.abs(i-3.5)*20}))
      ]);
      if (reduce.matches) return;
      await pause(100);

      const settle = {duration:780,easing:'cubic-bezier(.18,.72,.22,1)'};
      await Promise.all([
        ...stones.map((stone,index)=>play(stone,[
          {opacity:1,transform:line[index]},
          {opacity:1,transform:'translate(0,0) rotate(0deg) scale(1)'}
        ],settle)),
        ...words.map((word,i)=>play(word,[
          {transform:split[i]},{transform:'translate(0,0) scale(1)'}
        ],settle))
      ]);
    } finally {
      finishHomeIntro();
      introAnimations.forEach(animation=>animation.cancel());
      introAnimations.clear();
      home.classList.remove('intro-running');
    }
  }

  function storyMarkup(chapter,index) {
    const paragraphs = chapter.story.map((text,i)=>`<p${i===0?' class="plot-extra-highlight"':''}>${escapeHTML(text)}</p>`).join('');
    return `
      <header class="story-intro">
        <span class="story-intro-eyebrow">${escapeHTML(chapter.period || 'CHAPITRE '+nr(index+1))} / ${escapeHTML(chapter.label)}</span>
        <span class="story-number" aria-hidden="true">${nr(index+1)}</span>
        <h1 class="story-title" id="storyTitle">${escapeHTML(chapter.title)}</h1>
      </header>
      <dl class="story-facts">
        <div><dt>LE POINT DE DÉPART</dt><dd>${escapeHTML(chapter.premise)}</dd></div>
        <div><dt>LA RÉALITÉ</dt><dd>${escapeHTML(chapter.reality)}</dd></div>
      </dl>
      <section class="plot" aria-labelledby="plotTitle">
        <div class="plot-heading"><h2 id="plotTitle">The Plot</h2><span class="plot-kicker">l’histoire derrière l’objet</span></div>
        <div class="plot-rule" id="plotRule" style="--slider-value:.08"><input type="range" min="0" max="100" value="8" id="plotSlider" aria-label="Développer le récit du chapitre" aria-valuetext="Résumé"/><span class="plot-pebble" aria-hidden="true"></span></div>
        <div class="plot-settings"><span>LA VERSION COURTE</span><span>L’HISTOIRE EN ENTIER</span></div>
        <div class="plot-text">
          <p class="plot-teaser">${escapeHTML(chapter.teaser)}</p>
          <div class="plot-more" id="plotMore"><div class="plot-more-inner">${paragraphs}</div></div>
        </div>
        <figure class="story-illustration"><img src="${escapeHTML(chapter.asset)}" alt="Illustration du chapitre ${escapeHTML(chapter.label)}" loading="lazy"><figcaption>OBJET ${nr(index+1)} / ${escapeHTML(chapter.label)}</figcaption></figure>
      </section>
      <div class="story-divider"></div>
      <div class="story-end"><span>La suite de l’histoire…</span><button type="button" id="nextStory">CHAPITRE SUIVANT ↗</button></div>
    `;
  }
  function centerBackgroundOnChapter(index) {
    if (!buttons[index]) return;
    const savedTransform = collection.style.transform;
    const savedTransition = collection.style.transition;
    const visualTransform = getComputedStyle(collection).transform;
    collection.style.transition = 'none';
    collection.style.transform = 'none';
    const bounds = home.getBoundingClientRect();
    const row = collection.getBoundingClientRect();
    const stone = buttons[index].getBoundingClientRect();
    collection.style.transform = visualTransform;
    collection.getBoundingClientRect();
    collection.style.transition = savedTransition;
    collection.style.transform = savedTransform;
    const scale = desktop.matches ? 1.65 : 1.18;
    const targetX = bounds.left + bounds.width * (desktop.matches ? .255 : .5);
    const targetY = bounds.top + bounds.height * (desktop.matches ? .48 : .27);
    const centerX = row.left + row.width / 2;
    const centerY = row.top + row.height / 2;
    const x = targetX - centerX - (stone.left + stone.width / 2 - centerX) * scale;
    const y = targetY - centerY - (stone.top + stone.height / 2 - centerY) * scale;
    home.style.setProperty('--collection-zoom', String(scale));
    home.style.setProperty('--collection-pan-x', `${x}px`);
    home.style.setProperty('--collection-pan-y', `${y}px`);
  }
  window.addEventListener('resize', () => {
    if (chapterDialog.open) centerBackgroundOnChapter(current);
  });
  viewport.addEventListener('scroll', () => {
    if (chapterDialog.open) centerBackgroundOnChapter(current);
  }, {passive:true});

  function markActiveChapter(index) {
    buttons.forEach((button, i) => {
      const active = i === index;
      button.classList.toggle('is-active', active);
      if (active) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
  }

  function paintChapter(index) {
    const chapter=CHAPTERS[index];
    current=index;
    markActiveChapter(index);
    centerBackgroundOnChapter(index);
    chapterDialog.style.setProperty('--stage-paper',chapter.paper);
    chapterDialog.style.setProperty('--stage-accent',chapter.accent);
    chapterDialog.style.setProperty('--stage-ink',chapter.ink);
    $('stageCounter').textContent=`${nr(index+1)} / ${nr(CHAPTERS.length)}`;
    $('stageCaption').textContent=chapter.label;
    $('sheetOverline').textContent=`${nr(index+1)} — ${chapter.label.toUpperCase()}`;
    stageImage.src=chapter.asset;
    stageImage.alt='Illustration du chapitre : '+chapter.label;
    storyContent.innerHTML=storyMarkup(chapter,index);
    storyScroller.scrollTop=0;
    $('readingProgress').style.width='0%';
    $('nextStory').addEventListener('click',()=>switchChapter(current+1));
    const slider=$('plotSlider'),more=$('plotMore'),rule=$('plotRule');
    slider.addEventListener('input',()=>{
      const value=Number(slider.value);
      rule.style.setProperty('--slider-value', String(value/100));
      rule.style.setProperty('--pebble-rotation', String((value-50)*.09)+'deg');
      more.classList.toggle('is-expanded',value>=46);
      slider.setAttribute('aria-valuetext',value>=46?'Récit complet':'Résumé');
    });
    const settings=storyContent.querySelector('.plot-settings');
    [...settings.children].forEach((item,i)=>{
      item.style.cursor='pointer';
      item.addEventListener('click',()=>{slider.value=i?'100':'8';slider.dispatchEvent(new Event('input'));});
    });
    announce(`Chapitre ${index+1} sur ${CHAPTERS.length} : ${chapter.label}`);
  }
  async function openChapter(index,{writeHistory=true,animate=true}={}) {
    if (transitioning || chapterDialog.open || starting) return;
    index=(index+CHAPTERS.length)%CHAPTERS.length;
    transitioning=true;
    focusBeforeOpen=document.activeElement;
    paintChapter(index);
    home.classList.add('is-reading');
    chapterDialog.show();
    if (writeHistory) updateHash(index);
    if (animate&&!reduce.matches) {
      const reveal=storySheet.animate([
        {transform:'translateX(100%)',opacity:0},
        {transform:'translateX(0)',opacity:1}
      ],{duration:540,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'});
      await reveal.finished.catch(()=>{});
      reveal.cancel();
    }
    transitioning=false;
    $('sheetClose').focus({preventScroll:true});
  }
  async function closeChapter({writeHistory=true,animate=true}={}) {
    if (transitioning||!chapterDialog.open) return;
    transitioning=true;
    home.classList.remove('is-reading');
    if (animate&&!reduce.matches) {
      const fade=storySheet.animate([
        {transform:'translateX(0)',opacity:1},
        {transform:'translateX(100%)',opacity:0}
      ],{duration:360,easing:'cubic-bezier(.4,0,.6,1)',fill:'both'});
      await fade.finished.catch(()=>{});
      chapterDialog.close();
      fade.cancel();
    } else chapterDialog.close();
    markActiveChapter(-1);
    if (writeHistory && hashIndex()>=0) updateHash(-1,true);
    transitioning=false;
    if (focusBeforeOpen?.isConnected) focusBeforeOpen.focus({preventScroll:true});
  }
  async function switchChapter(index,{writeHistory=true}={}) {
    if (transitioning || !chapterDialog.open) return;
    index=(index+CHAPTERS.length)%CHAPTERS.length;
    if (index===current) return;
    transitioning=true;
    if (!reduce.matches) {
      await Promise.allSettled([
        storyContent.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-18px)'}],{duration:190,easing:'ease-in',fill:'forwards'}).finished,

      ]);
      stageImage.getAnimations().forEach(animation=>animation.cancel());
      storyContent.getAnimations().forEach(animation=>animation.cancel());
    }
    paintChapter(index);
    if (writeHistory) updateHash(index,true);
    if (!reduce.matches) {
      await Promise.allSettled([
        storyContent.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'translateY(0)'}],{duration:530,delay:60,easing:'cubic-bezier(.22,1,.36,1)'}).finished
      ]);
    }
    transitioning=false;
    $('sheetClose').focus({preventScroll:true});
  }

  function bindCloseCursor(surface, cursor, isDismissArea) {
    surface.addEventListener('pointermove', event => {
      const show = event.pointerType === 'mouse' && isDismissArea(event.target);
      surface.classList.toggle('has-close-cursor', show);
      if (show) {
        cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px) translate(-50%, -50%)`;
      }
    });
    surface.addEventListener('pointerleave', () => surface.classList.remove('has-close-cursor'));
  }
  bindCloseCursor(home, $('closeCursor'), target =>
    home.classList.contains('is-reading') && !target.closest('.charm-button')
  );
  const isAboutBackground = target => !target.closest('.about-paper');
  bindCloseCursor(aboutDialog, $('aboutCloseCursor'), isAboutBackground);

  document.addEventListener('click', event => {
    if (!chapterDialog.open || event.target.closest('.story-sheet, .charm-button')) return;
    closeChapter();
  });

  stage.addEventListener('click', event=> {
    if (event.target.closest('button')) return;
    closeChapter();
  });
  $('backHome').addEventListener('click',()=>closeChapter());
  $('sheetClose').addEventListener('click',()=>closeChapter());
  $('prevChapter').addEventListener('click',event=>{event.stopPropagation();switchChapter(current-1);});
  $('nextChapter').addEventListener('click',event=>{event.stopPropagation();switchChapter(current+1);});
  chapterDialog.addEventListener('cancel',event=>{event.preventDefault();closeChapter();});
  chapterDialog.addEventListener('click',event=>{if(event.target===chapterDialog)closeChapter();});
  storyScroller.addEventListener('scroll',()=>{
    const max=Math.max(1,storyScroller.scrollHeight-storyScroller.clientHeight);
    $('readingProgress').style.width=(clamp(storyScroller.scrollTop/max)*100).toFixed(1)+'%';
  },{passive:true});
  document.addEventListener('keydown',event=>{
    if (chapterDialog.open) {
      if (event.key==='Escape') { event.preventDefault(); closeChapter(); return; }
      if (event.target?.matches?.('input[type="range"]')) return;
      if (event.key==='ArrowRight') {event.preventDefault();switchChapter(current+1);}
      if (event.key==='ArrowLeft') {event.preventDefault();switchChapter(current-1);}
    }
  });

  function enableSpringCharms() {
    if (reduce.matches||!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const keyNames=['x','y','r','sx','sy','skew'];
    const states=buttons.map(button=> {
      const target={x:0,y:0,r:0,sx:1,sy:1,skew:0};
      const value={...target};
      const velocity=Object.fromEntries(keyNames.map(k=>[k,0]));
      const st={button,motion:button.querySelector('.charm-motion'),target,value,velocity,down:false,dragDistance:0,pressedAt:null};
      button.addEventListener('pointermove',event=>{
        if (event.pointerType==='touch') return;
        const rect=button.getBoundingClientRect();
        const dx=clamp((event.clientX-rect.left)/rect.width*2-1,-1.1,1.1);
        const dy=clamp((event.clientY-rect.top)/rect.height*2-1,-1.1,1.1);
        st.target.x=dx*5.5;st.target.y=dy*5.5;
        st.target.r=dx*8;st.target.skew=dx*-4;
        st.target.sx=st.down?.89:1.04+Math.abs(dx)*.05;
        st.target.sy=st.down?1.17:.97;
        if (st.down && st.pressedAt) st.dragDistance=Math.max(st.dragDistance,Math.hypot(event.clientX-st.pressedAt.x,event.clientY-st.pressedAt.y));
        requestTick();
      },{passive:true});
      const reset=()=>{
        st.down=false;
        Object.assign(st.target,{x:0,y:0,r:0,sx:1,sy:1,skew:0});
        requestTick();
      };
      button.addEventListener('pointerdown',e=>{
        if(e.pointerType==='touch')return;
        st.down=true;st.dragDistance=0;st.pressedAt={x:e.clientX,y:e.clientY};
        st.target.sx=.83;st.target.sy=1.15;requestTick();
      });
      button.addEventListener('pointerup',reset);
      button.addEventListener('pointercancel',reset);
      button.addEventListener('pointerleave',reset);
      button.addEventListener('blur',reset);
      button.addEventListener('click',e=>{
        if(st.dragDistance>12){e.preventDefault();e.stopImmediatePropagation();st.dragDistance=0;}
      },true);
      return st;
    });
    let frame=0,last=0;
    function requestTick() {if(!frame && !document.hidden) frame=requestAnimationFrame(tick);}
    function tick(now) {
      frame=0;let moving=false;
      const factor=clamp((now-(last||now-16))/16.667,.5,2.3);last=now;
      for(const state of states){
        let localMoving=false;
        for (const key of keyNames){
          const force=(state.target[key]-state.value[key])*.18*factor;
          state.velocity[key]=(state.velocity[key]+force)*Math.pow(.72,factor);
          state.value[key]+=state.velocity[key]*factor;
          if(Math.abs(state.target[key]-state.value[key])>.002||Math.abs(state.velocity[key])>.002)localMoving=true;
          else{state.value[key]=state.target[key];state.velocity[key]=0;}
        }
        const v=state.value;
        state.motion.style.transform=`translate3d(${v.x.toFixed(2)}px,${v.y.toFixed(2)}px,0) rotate(${v.r.toFixed(2)}deg) scale(${v.sx.toFixed(3)},${v.sy.toFixed(3)}) skew(${v.skew.toFixed(2)}deg)`;
        moving ||= localMoving;
      }
      if (moving) requestTick();
    }
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)requestTick();});
  }

  let gesture=null;
  stage.addEventListener('pointerdown',event=>{
    if(event.pointerType!=='touch'||event.target.closest('button'))return;
    gesture={x:event.clientX,y:event.clientY};
  },{passive:true});
  stage.addEventListener('pointerup',event=>{
    if(!gesture||event.pointerType!=='touch')return;
    const dy=event.clientY-gesture.y;
    gesture=null;
    if(dy>65)closeChapter();
  },{passive:true});

  function showAbout() {
    if(chapterDialog.open||starting||transitioning)return;
    aboutDialog.showModal();
    home.classList.add('is-about');
    $('aboutTitle').focus({preventScroll:true});
  }
  function closeAbout() {if(aboutDialog.open)aboutDialog.close();}
  $('aboutFromHeader').addEventListener('click',showAbout);
  aboutDialog.addEventListener('click', event => {
    if (isAboutBackground(event.target)) closeAbout();
  });
  aboutDialog.addEventListener('close', () => {
    home.classList.remove('is-about');
    aboutDialog.classList.remove('has-close-cursor');
  });
  aboutDialog.addEventListener('cancel',event=>{event.preventDefault();closeAbout();});

  function syncLocation() {
    if (transitioning || starting) {
      setTimeout(syncLocation, 80);
      return;
    }
    const index=hashIndex();
    if(index<0 && chapterDialog.open) closeChapter({writeHistory:false,animate:false});
    else if(index>=0 && !chapterDialog.open) openChapter(index,{writeHistory:false,animate:false});
    else if(index>=0 && index!==current && chapterDialog.open)switchChapter(index,{writeHistory:false});
  }
  window.addEventListener('popstate', syncLocation);
  window.addEventListener('hashchange', syncLocation);

  enableSpringCharms();
  beginIntro().then(()=>{
    const start=hashIndex();
    if(start>=0) openChapter(start,{writeHistory:false,animate:false});
  }).catch(error=>{console.warn('Intro fallback',error);finishHomeIntro();});
  reduce.addEventListener('change', event=>{
    if(event.matches){introAnimations.forEach(animation=>animation.cancel());finishHomeIntro();}
  });
})();
