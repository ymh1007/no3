(() => {
  const slider = document.querySelector('.best-contents1');
  if (!slider) return;

  const FRICTION = 0.95;
  const MIN_SPEED = 0.02;

  let down = false, drag = false, blockClick = false;
  let startX = 0, startScroll = 0;
  let lastX = 0, lastTime = 0, velocity = 0;
  let raf = null;

  // 관성 이동
  function glide(prevTime) {
    raf = requestAnimationFrame(now => {
      const dt = now - prevTime;
      const before = slider.scrollLeft;

      slider.scrollLeft += velocity * dt;
      velocity *= Math.pow(FRICTION, dt / 16);

      const hitEdge = slider.scrollLeft === before;
      if (Math.abs(velocity) > MIN_SPEED && !hitEdge) glide(now);
      else raf = null;
    });
  }

  function stopGlide() {
    if (raf) { cancelAnimationFrame(raf); raf = null; }
  }

  slider.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    blockClick = !!raf;
    stopGlide();

    down = true;
    drag = false;
    velocity = 0;
    startX = lastX = e.clientX;
    startScroll = slider.scrollLeft;
    lastTime = performance.now();
  });

  slider.addEventListener('pointermove', e => {
    if (!down) return;

    const dx = e.clientX - startX;
    if (!drag && Math.abs(dx) > 8) {
      drag = true;
      slider.setPointerCapture(e.pointerId);
    }
    if (!drag) return;

    slider.scrollLeft = startScroll - dx;

    const now = performance.now();
    const dt = Math.max(now - lastTime, 1);
    const v = -(e.clientX - lastX) / dt;
    velocity = 0.7 * v + 0.3 * velocity;
    lastX = e.clientX;
    lastTime = now;
  });

  const end = () => {
    if (!down) return;
    down = false;

    if (drag && performance.now() - lastTime < 80 && Math.abs(velocity) > MIN_SPEED) {
      glide(performance.now());
    }
  };
  slider.addEventListener('pointerup', end);
  slider.addEventListener('pointercancel', end);

  slider.addEventListener('click', e => {
    if (drag || blockClick) {
      e.preventDefault();
      e.stopPropagation();
      drag = false;
      blockClick = false;
    }
  }, true);

  slider.addEventListener('dragstart', e => e.preventDefault());
})();