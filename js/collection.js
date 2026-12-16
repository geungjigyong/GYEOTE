
/* ========================================
   DESIGN COLLECTION POPUP
======================================== */

(() => {
  const gallery = document.getElementById('collection');
  const modal = document.getElementById('modal');
  const content = document.getElementById('modal-content');

  if (!gallery || !modal || !content) {
    console.error('Collection: HTML 요소를 찾을 수 없습니다.');
    return;
  }

  let activeButton = null;

  // 이미지 클릭 시 공용 팝업 열기
  gallery.addEventListener('click', (event) => {
    const button = event.target.closest('button');

    if (!button || !gallery.contains(button)) return;

    const image = button.querySelector('img');
    if (!image || modal.open) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    activeButton = button;

    modal.classList.add('collection-view');

    // 팝업 콘텐츠 생성
    const title = document.createElement('h2');
    title.id = 'modal-title';
    title.textContent = '디자인 이미지 확대';
    title.hidden = true;

    const enlarged = document.createElement('img');
    enlarged.src = image.currentSrc || image.src;
    enlarged.alt = image.alt;
    enlarged.className = 'collection-enlarged';

    content.replaceChildren(title, enlarged);

    // 화면 중앙에 팝업 표시
    modal.showModal();

  }, true);

  // X 버튼 또는 딤드 영역 클릭 시 닫기
  modal.addEventListener('click', (event) => {
    if (!modal.classList.contains('collection-view')) return;

    if (
      event.target.closest('.dialog-close') ||
      event.target === modal
    ) {
      if (modal.open) modal.close();
    }
  });

  // 팝업 종료 후 초기화
  modal.addEventListener('close', () => {
    if (!modal.classList.contains('collection-view')) return;

    modal.classList.remove('collection-view');

    if (activeButton) {
      activeButton.focus({ preventScroll: true });
      activeButton = null;
    }
  });

  console.log('Collection popup ready');
})();
