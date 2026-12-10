(() => {

    let yOffset = 0;
    let prevScrollHeight = 0;
    let currentScene = 0;
    let enterNewScene = false;
    let monthX;
    let prmH;

    if (window.innerWidth <= 480) {
        monthX = -73.7;
        prmH = 1.8;
    } else {
        monthX = -44.5;
        prmH = 3;
    }

    const sceneInfo = [
        {
            type: 'sticky',
            heightNum: 3,
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-0'),
                photo_wrap: document.querySelector('.photo-wrap'),
                frame: document.querySelector('.photo-frame'),
                crosshair: document.querySelector('.crosshair-xy'),
                photo1: document.querySelector('.photo1'),
                photo2: document.querySelector('.photo2'),
                photo3: document.querySelector('.photo3'),
                photo4: document.querySelector('.photo4'),
            },
            values: {
                frame_width1: [ 22.63, 23, { start: 0, end: 0.05 } ],
                frame_top1: [ 46.56, 7.56, { start: 0, end: 0.05 } ],
                frame_left1: [ 1.5, 25.47, { start: 0, end: 0.05 } ],
                frame_width2: [ 23, 22.47, { start: 0.3, end: 0.35 } ],
                frame_top2: [ 7.56, 42, { start: 0.3, end: 0.35 } ],
                frame_left2: [ 25.47, 51.62, { start: 0.3, end: 0.35 } ],
                frame_top3: [ 42, 13.6, { start: 0.6, end: 0.65 } ],
                frame_left3: [ 51.62, 75.37, { start: 0.6, end: 0.65 } ],
				crosshair_translateX1: [ -37.185, -13.03, { start: 0, end: 0.05 } ],
				crosshair_translateY1: [ 22.359, -16.163, { start: 0, end: 0.05 } ],
                crosshair_translateX2: [ -13.03, 12.855, { start: 0.3, end: 0.35 } ],
				crosshair_translateY2: [ -16.163, 17.9, { start: 0.3, end: 0.35 } ],
                crosshair_translateX3: [ 12.855, 36.605, { start: 0.6, end: 0.65 } ],
				crosshair_translateY3: [ 17.9, -10.525, { start: 0.6, end: 0.65 } ],
                photo_opacity_in1: [ 0.2, 1, { start: 0, end: 0.05 } ],
                photo_opacity_in2: [ 0.2, 1, { start: 0.3, end: 0.35 } ],
                photo_opacity_in3: [ 0.2, 1, { start: 0.6, end: 0.65 } ],
                photo_opacity_out1: [ 1, 0.2, { start: 0, end: 0.05 } ],
                photo_opacity_out2: [ 1, 0.2, { start: 0.3, end: 0.35 } ],
                photo_opacity_out3: [ 1, 0.2, { start: 0.6, end: 0.65 } ],
                photo_filter_in1: [ 1, 0, { start: 0, end: 0.05 } ],
                photo_filter_in2: [ 1, 0, { start: 0.3, end: 0.35 } ],
                photo_filter_in3: [ 1, 0, { start: 0.6, end: 0.65 } ],
                photo_filter_out1: [ 0, 1, { start: 0, end: 0.05 } ],
                photo_filter_out2: [ 0, 1, { start: 0.3, end: 0.35 } ],
                photo_filter_out3: [ 0, 1, { start: 0.6, end: 0.65 } ],
            }
        },
        {
            type: 'normal',
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-1'),
            },
        },
        {
            type: 'sticky',
            heightNum: 4,
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-2'),
                month_wrap: document.querySelector('.month-wrap'),
                month: document.querySelector('.month-contents'),
            },
            values: {
                month_translateX: [ 0, monthX, { start: 0.4, end: 0.75 } ],
            }
        },
        {
            type: 'sticky',
            heightNum: 4,
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-3'),
                color_wrap: document.querySelector('.color-wrap'),
                color: document.querySelectorAll('.color > div'),
                color_prd: document.querySelectorAll('.color-prd > div'),
            },
        },
        {
            type: 'sticky',
            heightNum: prmH,
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-4'),
                promotion_contents: document.querySelector('.promotion-pc'),
                promotion1: document.querySelector('.promotion-pc .promotion1'),
                promotion2: document.querySelector('.promotion-pc .promotion2'),
                promotion3: document.querySelector('.promotion-pc .promotion3'),
            },
            values: {
                promotion1_left: [ 34.5, 2, { start: 0.4, end: 0.5 } ],
                promotion2_rotateZ: [ 8, 0, { start: 0.4, end: 0.5 } ],
                promotion3_rotateZ: [ 16, 8, { start: 0.4, end: 0.5 } ],
                promotion3_rotateZ1: [ 8, 0, { start: 0.6, end: 0.7 } ],
                promotion3_right: [ 34.5, 2, { start: 0.6, end: 0.7 } ],
            }
        },
    ];

    function setLayout(){
        for (let i = 0; i < sceneInfo.length; i++){
            if (sceneInfo[i].type === 'sticky') {
				sceneInfo[i].scrollHeight = sceneInfo[i].heightNum * window.innerHeight;
			} else if (sceneInfo[i].type === 'normal') {
				sceneInfo[i].scrollHeight = sceneInfo[i].objs.container.offsetHeight;
			}
            sceneInfo[i].objs.container.style.height = `${sceneInfo[i].scrollHeight}px`;
        }

        yOffset = window.pageYOffset;
        let totalScrollHeight = 0;
		for (let i = 0; i < sceneInfo.length; i++) {
			totalScrollHeight += sceneInfo[i].scrollHeight;
			if (totalScrollHeight >= yOffset) {
				currentScene = i;
				break;
			}
		}
        document.body.setAttribute('id', `show-scene-${currentScene}`);
    }

    function calcValues(values, currentYOffset){
        let rv;

        const scrollHeight = sceneInfo[currentScene].scrollHeight;
        const scrollRatio = currentYOffset / scrollHeight;

        if(values.length === 3){
            const partScrollStart = values[2].start * scrollHeight;
			const partScrollEnd = values[2].end * scrollHeight;
			const partScrollHeight = partScrollEnd - partScrollStart;

            if (currentYOffset >= partScrollStart && currentYOffset <= partScrollEnd) {
				rv = (currentYOffset - partScrollStart) / partScrollHeight * (values[1] - values[0]) + values[0];
			} else if (currentYOffset < partScrollStart) {
				rv = values[0];
			} else if (currentYOffset > partScrollEnd) {
				rv = values[1];
			}
        } else {
            rv = scrollRatio * (values[1] - values[0]) + values[0];
        }

        return rv;
    }

    function playAnimation(){
        const objs = sceneInfo[currentScene].objs;
		const values = sceneInfo[currentScene].values;
        const currentYOffset = yOffset - prevScrollHeight;
        const scrollHeight = sceneInfo[currentScene].scrollHeight;
        const scrollRatio = currentYOffset / scrollHeight;

        switch (currentScene){
            case 0:
                objs.photo_wrap.classList.add('sticky');

                if (scrollRatio <= 0.2){
                    objs.frame.style.width = `${calcValues(values.frame_width1, currentYOffset)}%`;
                    objs.frame.style.top = `${calcValues(values.frame_top1, currentYOffset)}%`;
                    objs.frame.style.left = `${calcValues(values.frame_left1, currentYOffset)}%`;
                    objs.photo1.style.opacity = `${calcValues(values.photo_opacity_out1, currentYOffset)}`;
                    objs.photo1.style.filter = `grayscale(${calcValues(values.photo_filter_out1, currentYOffset)})`;
                    objs.photo2.style.opacity = `${calcValues(values.photo_opacity_in1, currentYOffset)}`;
                    objs.photo2.style.filter = `grayscale(${calcValues(values.photo_filter_in1, currentYOffset)})`;
                    objs.crosshair.style.transform = `translate(${calcValues(values.crosshair_translateX1, currentYOffset)}%, ${calcValues(values.crosshair_translateY1, currentYOffset)}%)`
                } else if (scrollRatio <= 0.5){
                    objs.frame.style.width = `${calcValues(values.frame_width2, currentYOffset)}%`;
                    objs.frame.style.top = `${calcValues(values.frame_top2, currentYOffset)}%`;
                    objs.frame.style.left = `${calcValues(values.frame_left2, currentYOffset)}%`;
                    objs.photo2.style.opacity = `${calcValues(values.photo_opacity_out2, currentYOffset)}`;
                    objs.photo2.style.filter = `grayscale(${calcValues(values.photo_filter_out2, currentYOffset)})`;
                    objs.photo3.style.opacity = `${calcValues(values.photo_opacity_in2, currentYOffset)}`;
                    objs.photo3.style.filter = `grayscale(${calcValues(values.photo_filter_in2, currentYOffset)})`;
                    objs.crosshair.style.transform = `translate(${calcValues(values.crosshair_translateX2, currentYOffset)}%, ${calcValues(values.crosshair_translateY2, currentYOffset)}%)`
                } else if (scrollRatio <= 0.8){
                    objs.frame.style.top = `${calcValues(values.frame_top3, currentYOffset)}%`;
                    objs.frame.style.left = `${calcValues(values.frame_left3, currentYOffset)}%`;
                    objs.photo3.style.opacity = `${calcValues(values.photo_opacity_out3, currentYOffset)}`;
                    objs.photo3.style.filter = `grayscale(${calcValues(values.photo_filter_out3, currentYOffset)})`;
                    objs.photo4.style.opacity = `${calcValues(values.photo_opacity_in3, currentYOffset)}`;
                    objs.photo4.style.filter = `grayscale(${calcValues(values.photo_filter_in3, currentYOffset)})`;
                    objs.crosshair.style.transform = `translate(${calcValues(values.crosshair_translateX3, currentYOffset)}%, ${calcValues(values.crosshair_translateY3, currentYOffset)}%)`
                }
                if (scrollRatio >= 0.9){
                    objs.photo_wrap.classList.remove('sticky');
                    objs.photo_wrap.style.marginTop = `${scrollHeight * 0.9}px`;
                    objs.container.style.marginBottom = `-${scrollHeight * 1}px`;
                } else {
                    objs.photo_wrap.classList.add('sticky');
                    objs.photo_wrap.style.marginTop = 0;
                    objs.container.style.marginBottom = 0;
                }
            break;
            case 2:
                objs.month.style.transform = `translate(${calcValues(values.month_translateX, currentYOffset)}%)`;

                if (0.22 < scrollRatio && scrollRatio < 0.9) {
                    objs.month_wrap.classList.add('sticky');
                } else {
                    objs.month_wrap.classList.remove('sticky');
                }
                
                if (scrollRatio >= 0.9) {
                    objs.month_wrap.style.marginTop = `${scrollHeight * 0.55}px`;
                    objs.container.style.marginBottom = `-${scrollHeight * 0.715}px`;
                } else {
                    objs.month_wrap.style.marginTop = 0;
                    objs.container.style.marginBottom = 0;
                }
            break;
            case 3:
                if (0.1 < scrollRatio && scrollRatio < 0.85) {
                    objs.color_wrap.classList.add('sticky');
                } else {
                    objs.color_wrap.classList.remove('sticky');
                }

                if (scrollRatio >= 0.85) {
                    objs.color_wrap.style.marginTop = `${scrollHeight * 0.7}px`;
                    if (window.innerWidth <= 480) {
                        objs.container.style.marginBottom = `-${scrollHeight * 0.67}px`;
                    }
                } else {
                    objs.color_wrap.style.marginTop = 0;
                    if (window.innerWidth <= 480) {
                        objs.container.style.marginBottom = 0;
                    }
                }

                if (scrollRatio <= 0.4) {
                    objs.color[1].classList.remove('color-on');
                    objs.color[0].classList.add('color-on');
                    objs.color_prd.forEach(idx => idx.classList.remove('color-on'));
                    objs.color_prd[0].classList.add('color-on');
                } else if (scrollRatio <= 0.6) {
                    objs.color[2].classList.remove('color-on');
                    objs.color[1].classList.add('color-on');
                    objs.color_prd.forEach(idx => idx.classList.remove('color-on'));
                    objs.color_prd[1].classList.add('color-on');
                } else if (scrollRatio <= 0.7) {
                    objs.color[2].classList.add('color-on');
                    objs.color_prd.forEach(idx => idx.classList.remove('color-on'));
                    objs.color_prd[2].classList.add('color-on');
                }

                sceneInfo[4].objs.promotion1.style.left = '34.5%';
                sceneInfo[4].objs.promotion2.style.transform = 'rotateZ(8deg)';
                sceneInfo[4].objs.promotion3.style.transform = 'rotateZ(16deg)';
                sceneInfo[4].objs.promotion3.style.right = '34.5%';
            break;
            case 4:
                if (0.25 < scrollRatio && scrollRatio < 0.9) {
                    objs.promotion_contents.classList.add('sticky');
                } else {
                    objs.promotion_contents.classList.remove('sticky');
                }
                if (scrollRatio >= 0.9) {
                    objs.promotion_contents.style.marginTop = `${scrollHeight * 0.6}px`;
                    objs.promotion1.style.left = '2%';
                    objs.promotion2.style.transform = 'rotateZ(0deg)';
                    objs.promotion3.style.transform = 'rotateZ(0deg)';
                    objs.promotion3.style.right = '2%';
                } else {
                    objs.promotion_contents.style.marginTop = 0;
                }

                if (scrollRatio <= 0.55) {
                    objs.promotion1.style.left = `${calcValues(values.promotion1_left, currentYOffset)}%`;
                    objs.promotion2.style.transform = `rotateZ(${calcValues(values.promotion2_rotateZ, currentYOffset)}deg)`;
                    objs.promotion3.style.transform = `rotateZ(${calcValues(values.promotion3_rotateZ, currentYOffset)}deg)`;
                } else if (scrollRatio <= 0.8) {
                    objs.promotion3.style.transform = `rotateZ(${calcValues(values.promotion3_rotateZ1, currentYOffset)}deg)`;
                    objs.promotion3.style.right = `${calcValues(values.promotion3_right, currentYOffset)}%`;
                }
            break;
        }
    }

    function scrollLoop(){
        enterNewScene = false;
        prevScrollHeight = 0;
        for (let i = 0; i < currentScene; i++) {
			prevScrollHeight += sceneInfo[i].scrollHeight;
		}

        if (yOffset < prevScrollHeight + sceneInfo[currentScene].scrollHeight) {
			document.body.classList.remove('scroll-effect-end');
		}

        if (yOffset > prevScrollHeight + sceneInfo[currentScene].scrollHeight){
            enterNewScene = true;
            if (currentScene === sceneInfo.length -1) {
                document.body.classList.add('scroll-effect-end');
            }
            if (currentScene < sceneInfo.length -1) {
                currentScene++;
            }
            document.body.setAttribute('id', `show-scene-${currentScene}`);
        }

        if (yOffset < prevScrollHeight){
            enterNewScene = true;
            if (currentScene === 0) return;
            currentScene--;
            document.body.setAttribute('id', `show-scene-${currentScene}`);
        }

        if (enterNewScene) return;

        playAnimation();
    }

    const slide = document.querySelector(".prd-contents");
    let slideItems = document.querySelectorAll(".prd-slide");
    const startSlide = slideItems[0];
    const endSlide = slideItems[slideItems.length - 1];
    const maxSlide = slideItems.length;
    let currSlide = 1;
    const prevBtn = document.querySelector(".slide-prev");
    const nextBtn = document.querySelector(".slide-next");

    let firstclone = startSlide.cloneNode(true);
    let lastclone = endSlide.cloneNode(true);

    slide.appendChild(firstclone);
    slide.prepend(lastclone);

    let slideWidth;

    nextBtn.addEventListener("click", () => {
        nextMove();
        clearInterval(loopInterval);
    });

    prevBtn.addEventListener("click", () => {
        prevMove();
        clearInterval(loopInterval);
    });

    let loopInterval = setInterval(() => {
        nextMove();
    }, 3000);

    function nextMove() {
        currSlide++;

        if (currSlide <= maxSlide) {
            slide.style.left = `-${slideWidth * currSlide}px`;
        } else {
            currSlide = 0;
            slide.style = `transition: ${0}s; left: -${slideWidth * currSlide}px`;
            slide.offsetHeight;
            currSlide++;
            setTimeout(() => {
            slide.style = `transition: ${1.8}s; left: -${slideWidth * currSlide}px`;
            }, 0);
        }
    }

    function prevMove() {
        currSlide--;

        if (currSlide > 0) {
            slide.style.left = `-${slideWidth * currSlide}px`;
        } else {
            currSlide = maxSlide + 1;
            slide.style = `transition: ${0}s; left: -${slideWidth * currSlide}px`;
            currSlide--;
            setTimeout(() => {
            slide.style = `transition: ${1.8}s; left: -${slideWidth * currSlide}px`;
            }, 0);
        }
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

    slide.addEventListener("mouseover", () => {
        clearInterval(loopInterval);
    });

    slide.addEventListener("mouseout", () => {
        loopInterval = setInterval(() => {
            nextMove();
        }, 3000);
    });


    window.addEventListener('load', () => {
        document.body.classList.remove('before-load');
        setTimeout(() => {
            window.scrollTo(0, 0);
        }, 100);

        setLayout();

        slideWidth = slide.clientWidth / 5;
    
        let offset = slideWidth * currSlide;
        slide.style.left = `${-offset}px`;

        const header = document.querySelector(".header");
        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            yOffset = window.pageYOffset;
            scrollLoop();

            const currentScroll = window.scrollY;

            if(currentScroll <= 0){
                header.classList.remove("hide");
                return;
            }

            if(currentScroll > lastScroll){
                header.classList.add("hide");
            } else {
                header.classList.remove("hide");
            }

            lastScroll = currentScroll;
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 900) {
                window.location.reload();
            }
        });

        window.addEventListener('orientationchange', () => {
            scrollTo(0, 0);
            setTimeout(() => {
                window.location.reload();
            }, 500);
        });
    });
})();