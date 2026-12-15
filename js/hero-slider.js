/* GYEOTE | 메인 이미지 + 문구 동시 롤링 */
(() => {
  'use strict';
  const SLIDE_INTERVAL = 5000; // 전환 간격: 8초 (1000 = 1초)
  const FADE_DURATION = 900;   // 이미지 CSS 전환 시간

  function init() {
    const slider = document.querySelector('#hero [data-hero-slider]');
    if (!slider || slider.dataset.synced === 'true') return;
    const photos = Array.from(slider.querySelectorAll('.hero-photo'));
    if (!photos.length) return;
    slider.dataset.synced = 'true';
    const rolling = document.querySelector('#hero-message-rolling');
    const messages = Array.from(rolling?.querySelectorAll('.hero-message') || []);
    const dots = Array.from(rolling?.querySelectorAll('.message-dot') || []);
    const messagePause = rolling?.querySelector('.message-pause');
    const total = messages.length || photos.length;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const ready = new Set();
    let index = 0, current = null, timer = null, fadeTimer = null;
    let paused = motion.matches;
    const toggle = slider.querySelector('.hero-slider-toggle') || document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'hero-slider-toggle';
    if (!toggle.parentNode) slider.append(toggle);

    function updateButtons() {
      [toggle, messagePause].filter(Boolean).forEach(button => {
        button.hidden = total < 2;
        button.textContent = paused ? '▶' : 'Ⅱ';
        button.setAttribute('aria-label', paused ? '메인 자동 전환 재생' : '메인 자동 전환 일시정지');
      });
    }

    function schedule() {
      clearTimeout(timer);
      if (!paused && !document.hidden && total > 1 && ready.size) {
        timer = setTimeout(() => show(index + 1), SLIDE_INTERVAL);
      }
    }

    function settle() {
      clearTimeout(fadeTimer);
      photos.forEach(photo => {
        photo.classList.remove('is-entering');
        photo.classList.toggle('is-active', photo === current);
        photo.setAttribute('aria-hidden', String(photo !== current));
      });
    }

    function photoFor(i) {
      // 사진 3장 + 문구 4개인 경우 4번째 문구에는 2번째 사진 재사용.
      // 사진을 4장으로 추가하면 자동으로 1:1 대응합니다.
      const photoIndex = photos.length === 3 && total === 4 && i === 3 ? 1 : i % photos.length;
      const desired = photos[photoIndex];
      return ready.has(desired) ? desired : photos.find(photo => ready.has(photo));
    }

    function show(i, animate = true, restart = true) {
      index = (i + total) % total;
      messages.forEach((message, n) => {
        message.classList.toggle('is-active', n === index);
        message.setAttribute('aria-hidden', String(n !== index));
      });
      dots.forEach((dot, n) => {
        dot.classList.toggle('is-active', n === index);
        dot.setAttribute('aria-pressed', String(n === index));
      });
      const next = photoFor(index);
      if (next && next !== current) {
        settle();
        const previous = current;
        current = next;
        if (animate && !motion.matches && previous) {
          next.classList.add('is-entering');
          void next.offsetWidth;
          next.classList.add('is-active');
          next.setAttribute('aria-hidden', 'false');
          previous.setAttribute('aria-hidden', 'true');
          fadeTimer = setTimeout(settle, FADE_DURATION + 40);
        } else {
          settle();
        }
      }
      if (restart) schedule();
    }

    function register(photo) {
      if (ready.has(photo)) return;
      const first = !ready.size;
      ready.add(photo);
      photo.hidden = false;
      show(index, false, first);
    }
    function reject(photo) {
      ready.delete(photo);
      photo.hidden = true;
      if (current === photo) current = null;
      settle();
      show(index, false);
    }

    photos.forEach(photo => {
      if (photo.complete) {
        if (photo.naturalWidth) register(photo); else reject(photo);
      } else {
        photo.addEventListener('load', () => register(photo), {once: true});
        photo.addEventListener('error', () => reject(photo), {once: true});
      }
    });

    function changePause() {
      paused = !paused;
      updateButtons();
      schedule();
    }
    toggle.addEventListener('click', changePause);
    messagePause?.addEventListener('click', changePause);
    dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
    document.addEventListener('visibilitychange', schedule);
    motion.addEventListener('change', event => {
      if (event.matches) { paused = true; settle(); }
      updateButtons();
      schedule();
    });
    show(0, false);
    updateButtons();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, {once: true});
  } else init();
})();
