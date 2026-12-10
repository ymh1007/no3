(() => {
  const slider = document.querySelector('.best-contents1');
  if (!slider) return;

  let down = false;
  let drag = false;
  let startX = 0;
  let startScroll = 0;

  slider.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    down = true;
    drag = false;
    startX = e.clientX;
    startScroll = slider.scrollLeft;
  });

  slider.addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (!drag && Math.abs(dx) > 8) {
      drag = true;
      slider.setPointerCapture(e.pointerId);
    }
    if (drag) slider.scrollLeft = startScroll - dx;
  });

  const end = () => { down = false; };
  slider.addEventListener('pointerup', end);
  slider.addEventListener('pointercancel', end);

  slider.addEventListener('click', e => {
    if (drag) { e.preventDefault(); e.stopPropagation(); drag = false; }
  }, true);

  slider.addEventListener('dragstart', e => e.preventDefault());
})();