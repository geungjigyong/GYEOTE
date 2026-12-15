/* ========================================
   GYEOTE | CUSTOMER REVIEW MARQUEE
======================================== */

(() => {
  'use strict';

  // 롤링 속도 (1초당 이동하는 px)
  const SPEED = 30;

  const section = document.querySelector('#reviews');

  if (!section) return;

  const viewport = section.querySelector('.review-viewport');
  const track = section.querySelector('.review-track');
  const group = section.querySelector('.review-group');
  const pauseButton = section.querySelector('.review-pause');

  if (!viewport || !track || !group) return;
  if (!group.children.length) return;

  let paused = false;

  function setupMarquee() {

    // 기존 복제 그룹 제거
    track.querySelectorAll('[data-review-clone]')
      .forEach(item => item.remove());

    const groupWidth = group.getBoundingClientRect().width;

    if (!groupWidth) return;

    // 넓은 PC 화면에서도 빈 공간 없이 반복
    const cloneCount =
      Math.ceil(viewport.clientWidth / groupWidth) + 1;

    for (let i = 0; i < cloneCount; i++) {

      const clone = group.cloneNode(true);

      clone.setAttribute('data-review-clone', '');
      clone.setAttribute('aria-hidden', 'true');

      track.appendChild(clone);

    }

    // 카드 수에 관계없이 일정한 속도 유지
    const duration = groupWidth / SPEED;

    track.style.setProperty(
      '--review-distance',
      `-${groupWidth}px`
    );

    track.style.setProperty(
      '--review-duration',
      `${duration}s`
    );

    track.classList.add('is-ready');

  }

  // 일시정지 및 다시 재생
  if (pauseButton) {

    pauseButton.hidden = false;

    pauseButton.addEventListener('click', () => {

      paused = !paused;

      track.classList.toggle('is-paused', paused);

      pauseButton.textContent =
        paused ? '▶ 재생' : 'Ⅱ 일시정지';

    });

  }

  // 최초 실행
  setupMarquee();

  // 화면 크기 변경 대응
  let resizeTimer;

  window.addEventListener('resize', () => {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(setupMarquee, 150);

  });

})();