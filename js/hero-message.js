/* HERO MESSAGE ROLLING */

(() => {

  const rolling = document.querySelector("#hero-message-rolling");

  if (!rolling) return;

  const messages = rolling.querySelectorAll(".hero-message");
  const dots = rolling.querySelectorAll(".message-dot");
  const pauseButton = rolling.querySelector(".message-pause");

  const interval = 6000;

  let current = 0;
  let timer = null;
  let paused = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function showMessage(index) {

    current = (index + messages.length) % messages.length;

    messages.forEach((message, i) => {
      message.classList.toggle("is-active", i === current);
      message.setAttribute("aria-hidden", String(i !== current));
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === current);
      dot.setAttribute("aria-pressed", String(i === current));
    });

  }

  function stopRolling() {
    clearInterval(timer);
    timer = null;
  }

  function startRolling() {

    stopRolling();

    if (!paused && !document.hidden) {

      timer = setInterval(() => {
        showMessage(current + 1);
      }, interval);

    }

  }

  function updatePauseButton() {

    pauseButton.textContent = paused ? "▶" : "Ⅱ";

    pauseButton.setAttribute(
      "aria-label",
      paused ? "자동 전환 재생" : "자동 전환 일시정지"
    );

  }

  dots.forEach((dot, i) => {

    dot.addEventListener("click", () => {
      showMessage(i);
      startRolling();
    });

  });

  pauseButton.addEventListener("click", () => {

    paused = !paused;

    updatePauseButton();
    startRolling();

  });

  document.addEventListener("visibilitychange", startRolling);

  showMessage(0);
  updatePauseButton();
  startRolling();

})();