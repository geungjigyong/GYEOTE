/* ========================================
   GYEOTE | WEDDING TIMELINE ANIMATION
======================================== */

(() => {

  'use strict';

  // 타임라인 전체 이동 시간
  // 1000 = 1초
  const DURATION = 3200;

  const section = document.querySelector('#wedding-timeline');

  if (!section) return;

  const flow = section.querySelector('.wedding-flow');

  const steps = section.querySelectorAll(
    '.wedding-flow-step'
  );

  if (!flow || !steps.length) return;

  // 움직임 최소화 설정 시 애니메이션 생략
  if (window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches) {
    return;
  }

  let started = false;

  // 초기 상태
  flow.classList.add('is-animating');

  section.style.setProperty(
    '--timeline-progress', '0%'
  );


  function startTimeline() {

    // 최초 진입 시 한 번만 실행
    if (started) return;

    started = true;

    let startTime = null;

    function animate(currentTime) {

      if (startTime === null) {
        startTime = currentTime;
      }

      const elapsed = currentTime - startTime;

      const progress = Math.min(
        elapsed / DURATION, 1
      );

      // 시작과 끝을 자연스럽게 감속
      const eased =
        progress * progress * (3 - 2 * progress);

      // 동그라미 및 연결선 이동
      section.style.setProperty(
        '--timeline-progress',
        `${eased * 100}%`
      );

      // 각 시간 지점을 지날 때 순차 강조
      steps.forEach((step, index) => {

        const point =
          index / Math.max(steps.length - 1, 1);

        if (eased >= point) {
          step.classList.add('is-active');
        }

      });

      // 마지막 지점까지 애니메이션 반복
      if (progress < 1) {

        requestAnimationFrame(animate);

      } else {

        flow.classList.remove('is-animating');

        flow.classList.add('is-complete');

      }

    }

    requestAnimationFrame(animate);

  }


  // 스크롤 위치 감지
  if ('IntersectionObserver' in window) {

    const observer = new IntersectionObserver(

      (entries) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            startTimeline();

            observer.disconnect();

          }

        });

      },

      {
        threshold: 0.2
      }

    );

    observer.observe(flow);

  } else {

    startTimeline();

  }

})();