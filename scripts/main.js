/* Figma에 있는 트랙과 조작 버튼을 섹션별로 연결한다. */
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const Carousel = window.Swiper;
const mobileLayout = window.matchMedia('(max-width: 768px)');
const transitionSpeed = (speed) => reducedMotion.matches ? 0 : speed;

function repeatTrack(section) {
    const track = section.querySelector('.swiper-wrapper');
    const originals = [...track.children];
    originals.forEach((slide) => track.append(slide.cloneNode(true)));
    return originals.length;
}

function exposeVisibleSlides(slider, activeOnly = false) {
    slider.slides.forEach((slide, index) => {
        slide.inert = activeOnly
            ? index !== slider.activeIndex
            : !slider.visibleSlides.includes(slide);
    });
}

function fitContentCarousel(slider) {
    const fit = () => {
        const width = slider.el.clientWidth;
        if (width > 0 && width !== slider.params.width) {
            slider.params.width = width;
            slider.originalParams.width = width;
            slider.update();
        }
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(slider.el);
    slider.once('beforeDestroy', () => observer.disconnect());
}

if (Carousel) {
    const hero = document.querySelector('.hero');
    const heroSlides = repeatTrack(hero);
    const dots = hero.querySelector('.hero-pagination');
    const heroButtons = Array.from({ length: heroSlides }, (_, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'swiper-pagination-bullet';
        button.setAttribute('aria-label', '배너 ' + (index + 1) + '번으로 이동');
        dots.append(button);
        return button;
    });
    const setHeroPage = (slider) => {
        const active = (slider.realIndex + heroSlides - 1) % heroSlides;
        heroButtons.forEach((button, index) => {
            button.classList.toggle('swiper-pagination-bullet-active', index === active);
            button.setAttribute('aria-current', String(index === active));
        });
        exposeVisibleSlides(slider, true);
    };
    // 루프용 복제본으로 양쪽 배너 미리보기를 유지한다. 도트는 원본 세 장에 대응한다.
    const heroSlider = new Carousel(hero, {
        slidesPerView: 'auto',
        centeredSlides: true,
        initialSlide: heroSlides + 1,
        spaceBetween: 0,
        breakpoints: {
            769: { spaceBetween: 36 },
            1281: { spaceBetween: 43 },
        },
        loop: true,
        speed: transitionSpeed(500),
        autoplay: reducedMotion.matches ? false : {
            delay: 5000,
            pauseOnMouseEnter: true,
            disableOnInteraction: false,
        },
        a11y: { slideLabelMessage: '' },
        on: { init: setHeroPage, slideChange: setHeroPage, loopFix: setHeroPage },
    });
    heroButtons.forEach((button, index) => {
        button.addEventListener('click', () => {
            const target = (index + 1) % heroSlides;
            const forward = (target - heroSlider.realIndex + heroSlides * 2) % heroSlides;
            if (forward === 1) {
                heroSlider.slideNext();
            } else if (forward === 2) {
                heroSlider.slidePrev();
            }
        });
    });
    hero.addEventListener('focusin', () => heroSlider.autoplay?.pause());
    hero.addEventListener('focusout', (event) => {
        if (!hero.contains(event.relatedTarget) && !reducedMotion.matches) {
            heroSlider.autoplay?.resume();
        }
    });

    const arrivals = document.querySelector('.arrival-shell');
    const pageNumber = arrivals.querySelector('.page-count > span');
    const setArrivalPage = (slider) => {
        pageNumber.textContent = String(slider.realIndex + 1);
        exposeVisibleSlides(slider, true);
    };
    // 두 원본 페이지의 DOM 순서를 유지하면서 양쪽 끝에서 건너간다.
    const arrivalSlider = new Carousel(arrivals.querySelector('.arrival-carousel'), {
        speed: transitionSpeed(400),
        rewind: true,
        navigation: {
            prevEl: arrivals.querySelector('.carousel-prev'),
            nextEl: arrivals.querySelector('.carousel-next'),
        },
        on: { init: setArrivalPage, slideChange: setArrivalPage },
    });

    fitContentCarousel(arrivalSlider);

    // 모바일 그리드는 원본 노드만 사용하고, 넓은 화면에서만 캐러셀을 실행한다.
    document.querySelectorAll('.carousel-shell').forEach((section) => {
        const best = section.querySelector('.best-carousel');
        const track = best || section.querySelector('.review-slider');
        const wrapper = track.querySelector('.swiper-wrapper');
        const originals = [...wrapper.children];
        const visible = originals.length;
        let slider;
        let savedIndex = 0;

        function syncLayout() {
            if (mobileLayout.matches) {
                if (slider) {
                    savedIndex = slider.realIndex % visible;
                    slider.destroy(true, true);
                    slider = undefined;
                    wrapper.replaceChildren(...originals);
                    originals.forEach((slide) => { slide.inert = false; });
                }
                return;
            }

            if (slider) {
                return;
            }

            repeatTrack(track);
            const updateVisibility = (slider) => exposeVisibleSlides(slider);
            slider = new Carousel(track, {
                slidesPerView: visible - 2,
                initialSlide: savedIndex,
                spaceBetween: 20,
                speed: transitionSpeed(400),
                loop: true,
                autoplay: best || reducedMotion.matches ? false : {
                    delay: 3500,
                    pauseOnMouseEnter: false,
                    disableOnInteraction: false,
                    waitForTransition: false,
                },
                watchSlidesProgress: true,
                navigation: {
                    prevEl: section.querySelector('.carousel-prev, .review-prev'),
                    nextEl: section.querySelector('.carousel-next, .review-next'),
                },
                a11y: { slideLabelMessage: '' },
                on: { init: updateVisibility, transitionEnd: updateVisibility, resize: updateVisibility },
                breakpoints: {
                    // TAB의 1240px 트랙에 285px 카드 네 장과 다섯 번째 카드 일부를 표시한다.
                    769: { slidesPerView: best ? (1240 + 20) / (285 + 20) : 3 },
                    1281: { slidesPerView: visible - 1 },
                    1500: { slidesPerView: visible },
                },
            });
            fitContentCarousel(slider);
        }

        syncLayout();
        mobileLayout.addEventListener('change', syncLayout);
    });
}

/* 카드가 키보드 포커스를 받으면 기본 이미지와 호버 상태를 전환한다. */
const main = document.querySelector('main');
main.addEventListener('focusin', (event) => {
    event.target.closest('.product-card')?.classList.add('is-focused');
});
main.addEventListener('focusout', (event) => {
    const card = event.target.closest('.product-card');
    if (card && !card.contains(event.relatedTarget)) {
        card.classList.remove('is-focused');
    }
});

/* 임시 이동 링크의 기본 앵커 이동만 막는다. */
document.addEventListener('click', (event) => {
    if (event.target.closest('a[href="#"]')) {
        event.preventDefault();
    }
});

/* 검색창의 표시 상태와 접근성 상태를 함께 갱신한다. */
const searchTrigger = document.querySelector('.header-search-trigger');
const headerSearch = document.querySelector('#header-search');
const searchInput = headerSearch.querySelector('input');

function setHeaderSearch(open) {
    searchTrigger.setAttribute('aria-expanded', String(open));
    headerSearch.inert = !open;

    if (!open) {
        searchTrigger.focus({ preventScroll: true });
        return;
    }

    const expansion = headerSearch.getAnimations().find((animation) => animation.transitionProperty === 'transform');
    if (reducedMotion.matches || !expansion) {
        searchInput.focus({ preventScroll: true });
        return;
    }

    expansion.finished.then(() => {
        if (!headerSearch.inert) {
            searchInput.focus({ preventScroll: true });
        }
    }, () => { /* 빠르게 토글하면 진행 중인 전환이 취소된다. */ });
}

searchTrigger.addEventListener('click', () => setHeaderSearch(headerSearch.inert));
headerSearch.querySelector('.header-search-close').addEventListener('click', () => setHeaderSearch(false));
headerSearch.addEventListener('submit', (event) => event.preventDefault());
mobileLayout.addEventListener('change', () => {
    if (mobileLayout.matches && !headerSearch.inert) {
        setHeaderSearch(false);
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !headerSearch.inert) {
        event.preventDefault();
        setHeaderSearch(false);
    }
});

document.addEventListener('click', (event) => {
    if (!headerSearch.inert && !headerSearch.contains(event.target) && !searchTrigger.contains(event.target)) {
        setHeaderSearch(false);
    }
});

/* 모달의 기본 포커스 제한을 사용하고 닫힌 뒤 메뉴 버튼으로 돌아간다. */
const menuTrigger = document.querySelector('.site-menu-trigger');
const siteMenu = document.querySelector('.site-menu');
const mobileMenuClose = siteMenu.querySelector('.site-menu-close--outside');
const menuSearchTrigger = siteMenu.querySelector('.site-menu-search');
const menuSearchForm = siteMenu.querySelector('.site-menu-search-form');
const menuSearchInput = menuSearchForm.querySelector('input');
const root = document.documentElement;

function setMenuSearch(open) {
    menuSearchTrigger.setAttribute('aria-expanded', String(open));
    menuSearchForm.inert = !open;
}

menuSearchTrigger.addEventListener('click', async () => {
    const open = menuSearchForm.inert;
    setMenuSearch(open);
    if (!open) {
        menuSearchTrigger.focus({ preventScroll: true });
        return;
    }

    const expansion = menuSearchForm.getAnimations().find((animation) =>
        animation.transitionProperty === 'grid-template-rows');
    await expansion?.finished.catch(() => {});
    if (siteMenu.open && !siteMenu.classList.contains('is-closing') && !menuSearchForm.inert) {
        menuSearchInput.focus({ preventScroll: true });
    }
});
menuSearchForm.addEventListener('submit', (event) => event.preventDefault());
mobileLayout.addEventListener('change', (event) => {
    if (!event.matches) {
        setMenuSearch(false);
    }
});

menuTrigger.addEventListener('click', () => {
    if (siteMenu.open) {
        return;
    }

    const scrollbarWidth = window.innerWidth - root.clientWidth;
    root.style.setProperty('--site-menu-scrollbar', scrollbarWidth + 'px');
    root.classList.add('site-menu-open');
    siteMenu.showModal();
    if (mobileLayout.matches) {
        mobileMenuClose.focus({ preventScroll: true });
    }
    menuTrigger.setAttribute('aria-expanded', 'true');
});

function closeSiteMenu() {
    if (!siteMenu.open || siteMenu.classList.contains('is-closing')) {
        return;
    }

    siteMenu.classList.add('is-closing');
    window.setTimeout(() => siteMenu.close(), transitionSpeed(300));
}

siteMenu.querySelectorAll('.site-menu-close').forEach((button) => {
    button.addEventListener('click', closeSiteMenu);
});
siteMenu.addEventListener('click', (event) => {
    if (event.target === siteMenu) {
        closeSiteMenu();
    }
});
siteMenu.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeSiteMenu();
});
siteMenu.addEventListener('close', () => {
    setMenuSearch(false);
    siteMenu.classList.remove('is-closing');
    root.classList.remove('site-menu-open');
    root.style.removeProperty('--site-menu-scrollbar');
    menuTrigger.setAttribute('aria-expanded', 'false');
    menuTrigger.focus({ preventScroll: true });
});

/* 모바일에서는 이미지 버튼으로 한 상품의 조작 영역만 표시한다. */
let openProductMedia = null;

function setProductActions(media, open) {
    const trigger = media.querySelector('.product-actions-trigger');
    const actions = media.querySelector('.product-actions');
    if (!open && actions.contains(document.activeElement)) {
        trigger.focus({ preventScroll: true });
    }
    trigger.setAttribute('aria-expanded', String(open));
    actions.inert = mobileLayout.matches && !open;
    media.closest('.product-card').classList.toggle('is-actions-open', open);
    openProductMedia = open ? media : null;
}

function syncProductActions() {
    if (openProductMedia) {
        setProductActions(openProductMedia, false);
    }
    main.querySelectorAll('.product-card').forEach((card) => {
        if (mobileLayout.matches) {
            card.removeAttribute('tabindex');
        } else {
            card.tabIndex = 0;
        }
        card.querySelector('.product-actions').inert = mobileLayout.matches;
        const trigger = card.querySelector('.product-actions-trigger');
        const name = card.querySelector('.product-info h3').textContent.trim();
        trigger.setAttribute('aria-label', name + ' 좋아요 및 장바구니');
    });
}

syncProductActions();
mobileLayout.addEventListener('change', syncProductActions);

document.addEventListener('click', (event) => {
    if (!mobileLayout.matches) {
        return;
    }
    const media = event.target.closest('.product-actions-trigger')?.closest('.product-media');
    const shouldOpen = media && media !== openProductMedia;

    if (openProductMedia && (media || !openProductMedia.closest('.product-card').contains(event.target))) {
        setProductActions(openProductMedia, false);
    }
    if (shouldOpen) {
        setProductActions(media, true);
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && openProductMedia && !siteMenu.open) {
        setProductActions(openProductMedia, false);
    }
});

main.querySelector('.arrival-carousel').swiper?.on('slideChange', () => {
    if (openProductMedia?.closest('.arrival-carousel')) {
        setProductActions(openProductMedia, false);
    }
});

/* 같은 상품 카드의 Swiper 복제본에도 버튼별 눌림 상태를 반영한다. */
main.addEventListener('click', (event) => {
    const button = event.target.closest('.product-actions button');
    if (!button) {
        return;
    }

    const { nodeId } = button.closest('.product-card').dataset;
    const action = button.getAttribute('aria-label');
    const pressed = button.getAttribute('aria-pressed') !== 'true';

    main.querySelectorAll(`.product-card[data-node-id="${nodeId}"] .product-actions button`).forEach((control) => {
        if (control.getAttribute('aria-label') === action) {
            control.setAttribute('aria-pressed', String(pressed));
        }
    });
});

/* 추천은 현재 카드의 순서만 바꾸고 상품 데이터와 조작 상태를 유지한다. */
const recommendation = main.querySelector('.recommendation');
const concernTabs = [...recommendation.querySelectorAll('.concern-tab-list .tab')];
const recommendationProducts = recommendation.querySelector('.recommendation-products');
const inactiveIcon = concernTabs[0].querySelector('.concern-tab-icon-bg').getAttribute('src');
const activeIcon = recommendation.querySelector('.tab.active .concern-tab-icon-bg').getAttribute('src');
let currentConcern = concernTabs.findIndex((tab) => tab.getAttribute('aria-pressed') === 'true');

function selectConcern(index, shuffle = true) {
    const count = mobileLayout.matches ? 4 : concernTabs.length;
    currentConcern = (index + count) % count;

    concernTabs.forEach((tab, position) => {
        const active = position === currentConcern;
        tab.classList.toggle('active', active);
        tab.setAttribute('aria-pressed', String(active));
        tab.querySelector('.concern-tab-icon-bg').src = active ? activeIcon : inactiveIcon;
    });

    if (!shuffle) {
        return;
    }

    const cards = [...recommendationProducts.children];
    const shuffled = [...cards];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }

    if (shuffled.length > 1 && shuffled.every((card, index) => card === cards[index])) {
        shuffled.push(shuffled.shift());
    }
    recommendationProducts.append(...shuffled);
}

concernTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectConcern(index));
});
mobileLayout.addEventListener('change', () => {
    if (mobileLayout.matches && currentConcern >= 4) {
        selectConcern(1, false);
    }
});
recommendation.querySelector('.carousel-prev').addEventListener('click', () => selectConcern(currentConcern - 1));
recommendation.querySelector('.carousel-next').addEventListener('click', () => selectConcern(currentConcern + 1));

/* 일러스트만 두 번 가볍게 기울이고, 중간에 벗어나면 현재 각도에서 복귀한다. */
const benefitHover = window.matchMedia('(hover: hover) and (pointer: fine)');
document.querySelectorAll('.benefits > aside').forEach((banner) => {
    const illustration = banner.querySelector('.membership-illustration img, .shipping-illustration img');
    let movement;

    banner.addEventListener('pointerenter', (event) => {
        if (event.pointerType !== 'mouse' || !benefitHover.matches || reducedMotion.matches) {
            return;
        }

        const start = getComputedStyle(illustration).transform;
        movement?.cancel();
        movement = illustration.animate([
            { transform: start },
            { transform: 'rotate(-5deg)' },
            { transform: 'rotate(5deg)' },
            { transform: 'rotate(-3deg)' },
            { transform: 'rotate(3deg)' },
            { transform: 'rotate(0deg)' },
        ], { duration: 620, easing: 'ease-in-out' });
    });

    banner.addEventListener('pointerleave', () => {
        if (movement?.playState !== 'running') {
            return;
        }

        const start = getComputedStyle(illustration).transform;
        movement.cancel();
        if (!reducedMotion.matches) {
            movement = illustration.animate(
                [{ transform: start }, { transform: 'rotate(0deg)' }],
                { duration: 180, easing: 'ease-out' },
            );
        }
    });

    reducedMotion.addEventListener('change', (event) => {
        if (event.matches) {
            movement?.cancel();
        }
    });
});

/* 섹션이 처음 보일 때만 움직인다. 초기 CSS는 스크립트 없이도 콘텐츠를 표시한다. */
function observeSectionEntrances() {
    if (reducedMotion.matches || !('IntersectionObserver' in window) || !Element.prototype.animate) {
        return;
    }

    const footer = document.querySelector('body > footer');
    const targets = main.querySelectorAll(
        ':scope > :is(.categories, .best-items, .new-arrivals, .recommendation, .skincare-lines, .events, .reviews, .benefits)',
    );
    const running = new Set();
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            const section = entry.target;
            observer.unobserve(section);
            if (reducedMotion.matches || entry.boundingClientRect.bottom <= 0) {
                return;
            }

            const elements = section === footer
                ? footer.querySelectorAll(':scope > .footer-logo, :scope > .footer-links')
                : [section];

            elements.forEach((element) => {
                const animation = element.animate([
                    { opacity: 0, transform: 'translateY(30px)' },
                    { opacity: 1, transform: 'translateY(0)' },
                ], { duration: 800, easing: 'ease-out' });
                running.add(animation);
                animation.finished.then(
                    () => running.delete(animation),
                    () => running.delete(animation),
                );
            });
        });
    });

    targets.forEach((section) => observer.observe(section));
    observer.observe(footer);

    reducedMotion.addEventListener('change', (event) => {
        if (event.matches) {
            observer.disconnect();
            running.forEach((animation) => animation.cancel());
        }
    });
}

observeSectionEntrances();
