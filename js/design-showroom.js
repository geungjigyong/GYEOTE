/* GYEOTE — PREMIUM DESIGN ATELIER */
(() => {
  function initDesignShowroom() {
    const showroom = document.querySelector('#design [data-design-showroom]');
    if (!showroom || showroom.hasAttribute('data-ready')) return;

    const menu = showroom.querySelector('.design-menu');
    const tablist = showroom.querySelector('[role="tablist"]');
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
    if (!tabs.length || panels.some(panel => !panel || !showroom.contains(panel))) return;

    let active = -1;
    const mobile = window.matchMedia('(max-width: 820px)');
    const updateOrientation = () => {
      tablist.setAttribute('aria-orientation', mobile.matches ? 'horizontal' : 'vertical');
    };
    updateOrientation();
    if (mobile.addEventListener) mobile.addEventListener('change', updateOrientation);
    else if (mobile.addListener) mobile.addListener(updateOrientation);

    function select(index, animate = true) {
      if (index === active || index < 0 || index >= tabs.length) return;
      active = index;
      tabs.forEach((tab, i) => {
        const selected = i === index;
        tab.classList.toggle('is-active', selected);
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        panels[i].hidden = !selected;
        panels[i].classList.remove('is-entering');
      });
      if (animate) panels[index].classList.add('is-entering');
    }

    tabs.forEach((tab, index) => {
      // PC: 마우스를 올리면 선택, 터치에서는 클릭으로 선택
      tab.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse' || event.pointerType === 'pen') select(index);
      });
      tab.addEventListener('click', () => select(index));
      tab.addEventListener('focus', () => select(index));
      tab.addEventListener('keydown', event => {
        let next;
        if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else if (event.key === (mobile.matches ? 'ArrowRight' : 'ArrowDown')) next = (index + 1) % tabs.length;
        else if (event.key === (mobile.matches ? 'ArrowLeft' : 'ArrowUp')) next = (index + tabs.length - 1) % tabs.length;
        else return;
        event.preventDefault();
        select(next);
        tabs[next].focus();
      });
    });

    // 이미지가 아직 준비되지 않았으면 깨진 이미지 대신 임시 영역 표시
    showroom.querySelectorAll('.design-product-image img').forEach(img => {
      img.addEventListener('error', () => { img.hidden = true; });
      img.addEventListener('load', () => { img.hidden = false; });
      if (img.complete && !img.naturalWidth) img.hidden = true;
    });

    select(0, false);
    showroom.setAttribute('data-ready', '');
    menu.hidden = false;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDesignShowroom, { once: true });
  } else {
    initDesignShowroom();
  }
})();
