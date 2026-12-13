'use strict';
// Case study scenes. Everything is readable without this script; it only adds motion and navigation polish.
(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = t => 1 - (1 - t) ** 3;
  document.body.insertAdjacentHTML('beforeend', '<div class="fx-grain" aria-hidden="true"></div><div class="curtain in instant" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><div class="cur" aria-hidden="true"></div><div class="ring" aria-hidden="true"></div>');
  const curtain = $('.curtain');

  // arrive: lift the curtain, then play the title in
  const arrive = () => {
    if (reduce) { curtain.className = 'curtain'; document.body.classList.add('on'); return; }
    requestAnimationFrame(() => requestAnimationFrame(() => {
      curtain.className = 'curtain in out';
      setTimeout(() => document.body.classList.add('on'), 200);
      setTimeout(() => { curtain.className = 'curtain'; }, 800);
    }));
  };
  arrive();
  addEventListener('pageshow', e => { if (e.persisted) { curtain.className = 'curtain in instant'; arrive(); } });

  // leave: close the curtain before any same-site page change
  document.addEventListener('click', ev => {
    const a = ev.target.closest('a[href]');
    if (!a || ev.defaultPrevented || ev.button || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || reduce) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || /\.(mp4|pdf|webp|png|jpg)$/i.test(url.pathname)) return;
    if (url.pathname === location.pathname) return;
    ev.preventDefault();
    try { sessionStorage.setItem('jh-curtain', '1'); } catch {}
    curtain.className = 'curtain in';
    setTimeout(() => { location.href = url.href; }, 620);
  });

  // reveal on view
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.rv').forEach(el => reduce ? el.classList.add('in') : io.observe(el));

  // chapter rail + active chapter
  const chapters = $$('.chapter'), rail = $('.rail'), railLinks = $$('.rail a');

  // decisions: tilt toward the pointer
  if (!reduce) $$('.case-decision').forEach(c => {
    c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 12}deg) translateZ(10px)`; });
    c.addEventListener('pointerleave', () => c.style.transform = '');
  });

  // video: quiet cover until asked to play (native controls still work without JS)
  const video = $('.case-player video'), play = $('.case-play'), status = $('.case-video-status');
  if (video && play) {
    video.controls = false; play.hidden = false;
    play.addEventListener('click', async () => { play.hidden = true; video.controls = true; video.focus({ preventScroll: true });
      try { await video.play(); } catch { if (status) { status.textContent = 'The video could not start. Use the player controls or the Open video link.'; status.hidden = false; } } });
  }

  // pointer
  const dot = $('.cur'), ring = $('.ring'); let mx = -100, my = -100, rx = -100, ry = -100;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; ring.classList.toggle('link', !!e.target.closest('a,button,summary')); }, { passive: true });

  // hero scene: the screen starts tilted and small, then straightens and fills as you scroll
  const hero = $('.hero'), screen = $('.screen'), copy = $('.hero .copy'), cue = $('.scrollcue');
  const desktop = () => innerWidth > 900 && !reduce;
  let cur = scrollY;
  (function loop() {
    cur += (scrollY - cur) * .14;
    const H = document.documentElement.scrollHeight - innerHeight;
    document.documentElement.style.setProperty('--p', (scrollY / Math.max(1, H)).toFixed(4));
    if (hero && screen && desktop()) {
      const p = clamp(cur / Math.max(1, hero.offsetHeight - innerHeight)), q = ease(clamp(p / .75));
      const tx = 17 - q * 17, s = .62 + q * .38;
      screen.style.transform = `translate(-50%,-50%) translateX(${tx}vw) rotateY(${-28 + q * 28 + (mx / innerWidth - .5) * 4 * (1 - q)}deg) rotateX(${16 - q * 16}deg) rotateZ(${3 - q * 3}deg) scale(${s})`;
      screen.style.setProperty('--gl', `${100 - q * 100}%`); screen.style.setProperty('--cap', clamp((p - .7) / .2).toFixed(2));
      copy.style.transform = `translateY(-50%) translateX(${-q * 12}vw)`; copy.style.opacity = String(1 - clamp(p / .45));
      if (cue) cue.style.opacity = String(1 - clamp(p * 6));
    }
    // chapters
    let act = -1; chapters.forEach((c, i) => { const r = c.getBoundingClientRect(); if (r.top < innerHeight * .5) act = i; });
    chapters.forEach((c, i) => c.classList.toggle('act', i === act));
    railLinks.forEach((l, i) => l.classList.toggle('act', i === act));
    if (rail) rail.classList.toggle('show', act >= 0 && chapters[chapters.length - 1].getBoundingClientRect().bottom > innerHeight * .4);
    rx += (mx - rx) * .18; ry += (my - ry) * .18;
    dot.style.transform = `translate3d(${mx}px,${my}px,0)`; ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
    requestAnimationFrame(loop);
  })();
})();
