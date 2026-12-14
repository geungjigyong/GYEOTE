/* =====================================================
   GYEOTE | 메인 이미지 자동 롤링
   이미지 추가 및 순서 변경: index.html의 hero-photo 태그
   전환 시간: 아래 SLIDE_INTERVAL 수정 (1000 = 1초)
   ===================================================== */

(() => {
  'use strict';

  const SLIDE_INTERVAL = 4000; // 사진 교체 간격: 4초
  const FADE_DURATION = 900;  // CSS의 transition 시간과 동일하게 유지

  function initHeroSlider(slider) {
    const photos = Array.from(slider.querySelectorAll('.hero-photo'));
    if (photos.length < 2) return;

    const ready = new Set();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let current = null;
    let timer = null;
    let transitioning = false;
    let paused = reducedMotion.matches;

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'hero-slider-toggle';
    toggle.hidden = true;
    slider.append(toggle);

    function updateButton() {
      toggle.hidden = ready.size < 2;
      toggle.textContent = paused ? '▶' : 'Ⅱ';
      toggle.setAttribute('aria-label', paused ? '메인 이미지 자동 재생' : '메인 이미지 일시정지');
    }

    function schedule() {
      window.clearTimeout(timer);
      if (paused || document.hidden || transitioning || ready.size < 2) return;
      timer = window.setTimeout(showNext, SLIDE_INTERVAL);
    }

    function showNext() {
      if (paused || document.hidden || transitioning) return;
      const available = photos.filter(photo => ready.has(photo));
      if (available.length < 2) return;
      const next = available[(available.indexOf(current) + 1) % available.length];
      if (next === current) return;

      const previous = current;
      transitioning = true;
      next.classList.add('is-entering');
      // 브라우저가 투명한 상태를 먼저 적용하도록 한 뒤 페이드 시작
      void next.offsetWidth;
      next.classList.add('is-active');
      next.setAttribute('aria-hidden', 'false');
      current = next;

      // 기존 사진은 전환이 끝날 때까지 유지해 빈 배경이 보이지 않게 합니다.
      window.setTimeout(() => {
        if (previous) {
          previous.classList.remove('is-active');
          previous.setAttribute('aria-hidden', 'true');
        }
        next.classList.remove('is-entering');
        transitioning = false;
        schedule();
      }, reducedMotion.matches ? 0 : FADE_DURATION + 40);
    }

    function registerPhoto(photo) {
      if (ready.has(photo)) return;
      ready.add(photo);
      if (!current) {
        // 첫 이미지 로딩 실패 시 정상적으로 로드된 사진을 사용합니다.
        photos.forEach(item => {
          item.classList.remove('is-active');
          item.setAttribute('aria-hidden', 'true');
        });
        current = photo;
        photo.classList.add('is-active');
        photo.setAttribute('aria-hidden', 'false');
      } else if (photo !== current) {
        photo.classList.remove('is-active');
        photo.setAttribute('aria-hidden', 'true');
      }
      photo.hidden = false;
      updateButton();
      schedule();
    }

    function rejectPhoto(photo) {
      ready.delete(photo);
      photo.hidden = true;
      photo.classList.remove('is-active', 'is-entering');
      photo.setAttribute('aria-hidden', 'true');
      if (current === photo) {
        current = photos.find(item => ready.has(item)) || null;
        if (current) {
          current.classList.add('is-active');
          current.setAttribute('aria-hidden', 'false');
        }
      }
      updateButton();
      schedule();
    }

    // 먼저 지정된 사진을 우선 표시하고, 다른 사진은 로딩 후 순환합니다.
    const first = photos[0];
    if (first.complete && first.naturalWidth > 0) registerPhoto(first);
    photos.forEach(photo => {
      if (photo.complete) {
        if (photo.naturalWidth > 0) registerPhoto(photo);
        else rejectPhoto(photo);
      } else {
        photo.addEventListener('load', () => registerPhoto(photo), { once: true });
        photo.addEventListener('error', () => rejectPhoto(photo), { once: true });
      }
    });

    toggle.addEventListener('click', () => {
      paused = !paused;
      updateButton();
      schedule();
    });

    document.addEventListener('visibilitychange', schedule);
    reducedMotion.addEventListener('change', event => {
      if (event.matches) paused = true;
      updateButton();
      schedule();
    });
    updateButton();
  }

  function start() {
    document.querySelectorAll('.hero-visual[data-hero-slider]').forEach(initHeroSlider);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
