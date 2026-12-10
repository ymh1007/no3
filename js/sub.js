(() => {
    const sizeButton = document.querySelectorAll(".detail-size li");

    sizeButton.forEach(button => {
        button.addEventListener("click", e=> {
            sizeButton.forEach(btn => btn.classList.remove("on1"));
            button.classList.add("on1");
            e.preventDefault();
        });
    });

    const slide = document.querySelector(".detail-prd");
    let slideWidth = slide.clientWidth;
    let slideItems = document.querySelectorAll(".detail-prd div");
    const startSlide = slideItems[0];
    const endSlide = slideItems[slideItems.length - 1];
    const maxSlide = slideItems.length;
    let currSlide = 1;

    let firstclone = startSlide.cloneNode(true);
    let lastclone = endSlide.cloneNode(true);

    slide.appendChild(firstclone);
    slide.prepend(lastclone);

    let offset = slideWidth * currSlide;
    slide.style.left = `${-offset}px`;

    function nextMove() {
        currSlide++;

        if (currSlide <= maxSlide) {
            slide.style.left = `-${slideWidth * currSlide}px`;
            paginationItems.forEach((i) => i.classList.remove("active"));
            paginationItems[currSlide - 1].classList.add("active");
        } else {
            currSlide = 0;
            slide.style = `transition: ${0}s; left: -${slideWidth * currSlide}px`;
            slide.offsetHeight;
            currSlide++;
            setTimeout(() => {
            slide.style = `transition: ${1}s; left: -${slideWidth * currSlide}px`;
            }, 0);
            paginationItems.forEach((i) => i.classList.remove("active"));
            paginationItems[currSlide - 1].classList.add("active");
        }
    }

    function prevMove() {
        currSlide--;

        if (currSlide > 0) {
            slide.style.left = `-${slideWidth * currSlide}px`;
            paginationItems.forEach((i) => i.classList.remove("active"));
            paginationItems[currSlide - 1].classList.add("active");
        } else {
            currSlide = maxSlide + 1;
            slide.style = `transition: ${0}s; left: -${slideWidth * currSlide}px`;
            currSlide--;
            setTimeout(() => {
            slide.style = `transition: ${1}s; left: -${slideWidth * currSlide}px`;
            }, 0);
            paginationItems.forEach((i) => i.classList.remove("active"));
            paginationItems[currSlide - 1].classList.add("active");
        }
    }

    const pagination = document.querySelector(".detail-pagination");

    for (let i = 0; i < maxSlide; i++) {
        if (i === 0) pagination.innerHTML += `<li class="active"></li>`;
        else pagination.innerHTML += `<li></li>`;
    }

    const paginationItems = document.querySelectorAll(".detail-pagination > li");

    for (let i = 0; i < maxSlide; i++) {
        paginationItems[i].addEventListener("click", () => {
            currSlide = i + 1;
            slide.style.left = `-${slideWidth * currSlide}px`;
            paginationItems.forEach((i) => i.classList.remove("active"));
            paginationItems[currSlide - 1].classList.add("active");
        });
    }

    let startPoint = 0;
    let endPoint = 0;

    slide.addEventListener("mousedown", (e) => {
        startPoint = e.pageX;
    });

    slide.addEventListener("mouseup", (e) => {
        endPoint = e.pageX;
        if (startPoint < endPoint) {
            prevMove();
        } else if (startPoint > endPoint) {
            nextMove();
        }
    });

    slide.addEventListener("touchstart", (e) => {
        startPoint = e.touches[0].pageX;
    });

    slide.addEventListener("touchend", (e) => {
        endPoint = e.changedTouches[0].pageX;
        if (startPoint < endPoint) {
            prevMove();
        } else if (startPoint > endPoint) {
            nextMove();
        }
    });

    const slider = document.querySelector(".prd-list1");

    let dragging = false;
    let startX = 0;
    let startScroll = 0;
    let lastX = 0;
    let velocity = 0;
    let animation = null;
    let moved = false;

    function startDrag(x) {
      dragging = true;
      moved = false;

      startX = x;
      startScroll = slider.scrollLeft;

      lastX = x;
      velocity = 0;

      cancelAnimationFrame(animation);

      slider.classList.add("dragging");
    }

    function moveDrag(x) {
      if (!dragging) {
        return;
      }

      const distance = x - startX;

      if (Math.abs(distance) > 5) {
        moved = true;
      }

      slider.scrollLeft =
        startScroll - distance;

      velocity = x - lastX;
      lastX = x;
    }

    function endDrag() {
      if (!dragging) {
        return;
      }

      dragging = false;

      slider.classList.remove("dragging");

      inertia();
    }

    function inertia() {
      velocity *= 0.94;

      slider.scrollLeft -= velocity;

      if (Math.abs(velocity) > 0.1) {
        animation =
          requestAnimationFrame(inertia);
      }
    }

    if ("PointerEvent" in window) {

      slider.addEventListener(
        "pointerdown",
        event => {
          startDrag(event.clientX);

          slider.setPointerCapture(
            event.pointerId
          );
        }
      );

      slider.addEventListener(
        "pointermove",
        event => {
          moveDrag(event.clientX);
        }
      );

      slider.addEventListener(
        "pointerup",
        endDrag
      );

      slider.addEventListener(
        "pointercancel",
        endDrag
      );

    } else {

      slider.addEventListener(
        "mousedown",
        event => {
          startDrag(event.pageX);
        }
      );

      window.addEventListener(
        "mousemove",
        event => {
          moveDrag(event.pageX);
        }
      );

      window.addEventListener(
        "mouseup",
        endDrag
      );

      slider.addEventListener(
        "touchstart",
        event => {
          startDrag(
            event.touches[0].pageX
          );
        },
        {
          passive: true
        }
      );

      slider.addEventListener(
        "touchmove",
        event => {
          moveDrag(
            event.touches[0].pageX
          );
        },
        {
          passive: true
        }
      );

      slider.addEventListener(
        "touchend",
        endDrag
      );

      slider.addEventListener(
        "touchcancel",
        endDrag
      );
    }

    slider.addEventListener(
      "click",
      event => {
        if (moved) {
          event.preventDefault();
          event.stopPropagation();

          moved = false;
        }
      },
      true
    );
})();