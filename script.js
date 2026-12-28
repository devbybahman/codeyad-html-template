// ====== Theme Toggle Logic ======

const desktopToggle = document.getElementById('theme-toggle-checkbox');
const mobileToggle = document.getElementById('mobile-theme-toggle-checkbox');
const body = document.body;

const syncToggles = (isLight) => {
    if (desktopToggle) desktopToggle.checked = isLight;
    if (mobileToggle) mobileToggle.checked = isLight;
};

const applyTheme = (theme) => {
    if (theme === 'light') {
        body.classList.add('light-theme');
        syncToggles(false); 
    } else {
        body.classList.add('dark-theme'); 
        body.classList.remove('light-theme');
        syncToggles(true); 
    }
};

const toggleTheme = () => {
    if (body.classList.contains('light-theme')) {
        localStorage.setItem('theme', 'dark');
        applyTheme('dark');
    } else {
        localStorage.setItem('theme', 'light');
        applyTheme('light');
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if(savedTheme === 'light') {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        syncToggles(false);
    } else {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        syncToggles(true);
    }
});

if (desktopToggle) desktopToggle.addEventListener('change', toggleTheme);
if (mobileToggle) mobileToggle.addEventListener('change', toggleTheme);


// ====== Mobile Menu Logic ======

const hamburgerBtn = document.getElementById('hamburger-btn');
const closeMenuBtn = document.getElementById('close-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuOverlay = document.getElementById('menu-overlay');

function openMenu() {
    body.classList.add('menu-open');
}

function closeMenu() {
    body.classList.remove('menu-open');
}

if (hamburgerBtn) hamburgerBtn.addEventListener('click', openMenu);
if (closeMenuBtn) closeMenuBtn.addEventListener('click', closeMenu);
if (menuOverlay) menuOverlay.addEventListener('click', closeMenu);
// ====== Swiper for Latest Courses ======
document.addEventListener('DOMContentLoaded', () => {

    const swiper = new Swiper('.latest-courses-slider', {
        // Optional parameters
        direction: 'horizontal',
        loop: true,

        // Navigation arrows
        navigation: {
            nextEl: '.latest-courses-next',
            prevEl: '.latest-courses-prev',
        },

        // Responsive breakpoints
        breakpoints: {
            // when window width is >= 320px
            320: {
                slidesPerView: 1.5,
                spaceBetween: 16
            },
            // when window width is >= 576px
            576: {
                slidesPerView: 2,
                spaceBetween: 20
            },
            // when window width is >= 768px
            768: {
                slidesPerView: 2.5,
                spaceBetween: 24
            },
            // when window width is >= 1200px
            1200: {
                slidesPerView: 3.5,
                spaceBetween: 24
            }
        }
    });
    //Search
    const mockData = [
        { title: 'آموزش جامع لاراول', url: 'course-page.html', img: 'https://codeyad.com/_ipx/w_600&f_webp&q_100&fit_contain/codeyad/assets/images/Courses/5f28d2f5-8c00-4f2f-a84f-250e95fe8121.webp' },
        { title: 'آموزش PHP', url: '#', img: 'https://codeyad.com/_ipx/w_600&f_webp&q_100&fit_contain/codeyad/assets/images/Courses/5f28d2f5-8c00-4f2f-a84f-250e95fe8121.webp' },
        { title: 'آموزش Python', url: '#', img: 'https://codeyad.com/_ipx/w_600&f_webp&q_100&fit_contain/codeyad/assets/images/Courses/5f28d2f5-8c00-4f2f-a84f-250e95fe8121.webp' },
        { title: 'آموزش طراحی سایت با HTML و CSS', url: '#', img: 'https://codeyad.com/_ipx/w_600&f_webp&q_100&fit_contain/codeyad/assets/images/Courses/5f28d2f5-8c00-4f2f-a84f-250e95fe8121.webp' },
        { title: 'آموزش React', url: '#', img: 'https://codeyad.com/_ipx/w_600&f_webp&q_100&fit_contain/codeyad/assets/images/Courses/5f28d2f5-8c00-4f2f-a84f-250e95fe8121.webp' },
        { title: 'آموزش Asp.Net Core', url: '#', img: 'https://codeyad.com/_ipx/w_600&f_webp&q_100&fit_contain/codeyad/assets/images/Courses/5f28d2f5-8c00-4f2f-a84f-250e95fe8121.webp' },
        { title: 'آموزش Django', url: '#', img: 'https://codeyad.com/_ipx/w_600&f_webp&q_100&fit_contain/codeyad/assets/images/Courses/5f28d2f5-8c00-4f2f-a84f-250e95fe8121.webp' },
    ];

    const desktopInput = document.getElementById('desktop-search-input');
    const desktopResults = document.getElementById('desktop-search-results');
    const mobileOpenBtn = document.querySelector('.mobile-search-btn');
    const mobileCloseBtn = document.getElementById('mobile-search-close-btn');
    const mobileSearchBar = document.getElementById('mobile-search-bar');
    const mobileInput = document.getElementById('mobile-search-input');
    const mobileResults = document.getElementById('mobile-search-results');

    const performSearch = (query) => {
        if (!query) return [];
        return mockData.filter(item => item.title.toLowerCase().includes(query.toLowerCase()));
    };

    const displayResults = (results, query, container) => {
        container.innerHTML = ''; 

        const resultsList = document.createElement('div');
        resultsList.className = 'search-results-list';

        if (results.length === 0) {
            resultsList.innerHTML = `<p class="search-no-results">نتیجه‌ای برای "${query}" یافت نشد.</p>`;
        } else {
            results.slice(0, 4).forEach(result => {
                const item = document.createElement('a');
                item.href = result.url;
                item.className = 'search-result-item';
                item.innerHTML = `
                    <img src="${result.img}" alt="${result.title}">
                    <span>${result.title}</span>
                `;
                resultsList.appendChild(item);
            });
        }

        container.appendChild(resultsList);

        if (results.length > 0) {
            const viewAll = document.createElement('a');
            viewAll.href = 'searchResults.html';
            viewAll.className = 'view-all-results';
            viewAll.textContent = 'مشاهده همه نتایج';
            container.appendChild(viewAll);
        }

        container.classList.add('active');
    };

    const hideResults = (container) => {
        container.classList.remove('active');
    };

    // --- Event Listeners ---
    if (desktopInput) {
        desktopInput.addEventListener('input', () => {
            const query = desktopInput.value;
            const results = performSearch(query);
            if (query) {
                displayResults(results, query, desktopResults);
            } else {
                hideResults(desktopResults);
            }
        });
    }

    if (mobileInput) {
        mobileInput.addEventListener('input', () => {
            const query = mobileInput.value;
            const results = performSearch(query);
            if (query) {
                displayResults(results, query, mobileResults);
            } else {
                hideResults(mobileResults);
            }
        });
    }

    if (mobileOpenBtn) {
        mobileOpenBtn.addEventListener('click', () => {
            mobileSearchBar.classList.add('active');
            mobileInput.focus();
        });
    }

    if (mobileCloseBtn) {
        mobileCloseBtn.addEventListener('click', () => {
            mobileSearchBar.classList.remove('active');
            hideResults(mobileResults);
        });
    }

    document.addEventListener('click', (e) => {
        if (desktopInput && !desktopInput.contains(e.target) && !desktopResults.contains(e.target)) {
            hideResults(desktopResults);
        }
        if (mobileInput && !mobileInput.contains(e.target) && !mobileResults.contains(e.target) && !mobileOpenBtn.contains(e.target) && !e.target.closest('.mobile-search-bar')) {
            mobileSearchBar.classList.remove('active');
            hideResults(mobileResults);
        }
    });






});
// ====== Swiper for Suggestions Section ======
document.addEventListener('DOMContentLoaded', () => {

    const suggestionsSwiper = new Swiper('.suggestions-slider', {
        loop: true,

        // Responsive breakpoints
        breakpoints: {
            320: {
                slidesPerView: 1.5,
                spaceBetween: 16
            },
            576: {
                slidesPerView: 2,
                spaceBetween: 20
            },
            768: {
                slidesPerView: 2.5,
                spaceBetween: 24
            },
            992: {
                slidesPerView: 2.5,
                spaceBetween: 24
            },
            1200: {
                slidesPerView: 3.5,
                spaceBetween: 24
            },
            1400: {
                slidesPerView: 3.5,
                spaceBetween: 24
            }
        }
    });
});
// ====== Swiper for Full-Width Promo Section ======
document.addEventListener('DOMContentLoaded', () => {

    const promoSwiper = new Swiper('.promo-slider', {
        loop: true,
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },

        pagination: {
            el: '.swiper-pagination', 
            clickable: true,       
        },
    });
    const heroSwiper = new Swiper('.hero-main-slider', {
        loop: true,
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },

        navigation: {
            nextEl: '.hero-slider-next',
            prevEl: '.hero-slider-prev',
        },
    });

});
// ====== FAQ Accordion Logic ======
document.addEventListener('DOMContentLoaded', () => {

    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const icon = item.querySelector('.faq-icon');

        question.addEventListener('click', () => {
            const currentlyActive = document.querySelector('.faq-item.active');

            if (currentlyActive && currentlyActive !== item) {
                currentlyActive.classList.remove('active');
                currentlyActive.querySelector('.faq-icon').textContent = '+';
            }

            item.classList.toggle('active');

            if (item.classList.contains('active')) {
                icon.textContent = '−'; // Minus sign
            } else {
                icon.textContent = '+';
            }
        });
    });
    const backToTopBtn = document.getElementById('back-to-top');

    // Show/hide button on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    // Smooth scroll to top on click
    backToTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});






// ====== Login/Signup Modal Logic ======
document.addEventListener('DOMContentLoaded', () => {

    const openModalBtns = document.querySelectorAll('.open-login-modal-btn');
    const closeModalBtn = document.getElementById('modal-close-btn');
    const loginModal = document.getElementById('login-modal');
    const modalOverlay = loginModal.querySelector('.modal-overlay');

    const emailTabBtn = document.getElementById('email-tab-btn');
    const mobileTabBtn = document.getElementById('mobile-tab-btn');
    const inputLabel = document.getElementById('input-label');
    const loginInput = document.getElementById('login-input');

    // Function to open the modal
    const openModal = () => {
        loginModal.classList.add('visible');
    };

    // Function to close the modal
    const closeModal = () => {
        loginModal.classList.remove('visible');
    };

    // Event listeners to open modal
    openModalBtns.forEach(btn => btn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
    }));

    // Event listeners to close modal
    closeModalBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);

    // Tab switching logic
    emailTabBtn.addEventListener('click', () => {
        mobileTabBtn.classList.remove('active');
        emailTabBtn.classList.add('active');
        inputLabel.textContent = 'ایمیل';
        loginInput.type = 'email';
        loginInput.placeholder = 'example@domain.com';
    });

    mobileTabBtn.addEventListener('click', () => {
        emailTabBtn.classList.remove('active');
        mobileTabBtn.classList.add('active');
        inputLabel.textContent = 'شماره همراه';
        loginInput.type = 'tel';
        loginInput.placeholder = '۰۹۱۲۳۴۵۶۷۸۹';
    });
});
// ====== Video Trailer Modal Logic (Corrected to use data-video-src) ======
document.addEventListener('DOMContentLoaded', () => {

    const openVideoBtn = document.querySelector('.open-video-modal-btn');
    const videoModal = document.getElementById('video-trailer-modal');
    const closeVideoBtn = document.getElementById('video-modal-close-btn');
    const videoOverlay = videoModal.querySelector('.modal-overlay');
    const trailerIframe = document.getElementById('trailer-iframe');

    if (openVideoBtn) {
        const baseVideoSrc = openVideoBtn.dataset.videoSrc;

        const videoSrcWithParams = `${baseVideoSrc}?autoplay=1&rel=0`;

        const openModal = () => {
            trailerIframe.src = videoSrcWithParams; 
            videoModal.classList.add('visible');
        };

        const closeModal = () => {
            videoModal.classList.remove('visible');
            trailerIframe.src = ''; 
        };

        openVideoBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });

        closeVideoBtn.addEventListener('click', closeModal);
        videoOverlay.addEventListener('click', closeModal);
    }
});
// ====== Course Page Tab Logic ======
document.addEventListener('DOMContentLoaded', () => {

    const tabs = document.querySelectorAll('.course-tabs .tab-link');
    const tabContents = document.querySelectorAll('.tab-content-container .tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = document.querySelector(tab.dataset.tabTarget);

            // Deactivate all tabs and contents
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(tc => tc.classList.remove('active'));

            // Activate the clicked tab and its content
            tab.classList.add('active');
            target.classList.add('active');
        });
    });

    // Re-initialize accordion for the course FAQ
    const courseFaqItems = document.querySelectorAll('.course-faq .faq-item');
    courseFaqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            item.classList.toggle('active');
        });
    });
});
// ====== Dashboard Panel (Tab) Switching Logic ======
document.addEventListener('DOMContentLoaded', () => {

    const dashboardNavLinks = document.querySelectorAll('.dashboard-nav a:not(.logout-link)');
    const dashboardPanels = document.querySelectorAll('.dashboard-panel');

    dashboardNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            const targetId = link.dataset.target;
            const targetPanel = document.querySelector(targetId);

            // Deactivate all links and panels
            dashboardNavLinks.forEach(navLink => navLink.classList.remove('active'));
            dashboardPanels.forEach(panel => panel.classList.remove('active'));

            // Activate the clicked link and its target panel
            link.classList.add('active');
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
});
// ====== JavaScript-Powered Sticky Sidebar for Blog Page ======
document.addEventListener('DOMContentLoaded', () => {

    const sidebar = document.querySelector('.sidebar-inner-sticky');
    const sidebarContainer = document.querySelector('.blog-sidebar');
    const mainContent = document.querySelector('.blog-grid-container');

    if (sidebar && sidebarContainer && mainContent) {

        const stickyLogic = () => {
            if (window.innerWidth <= 992) {
                sidebar.classList.remove('is-sticky-fixed', 'is-sticky-bottom');
                sidebar.style.width = 'auto';
                return;
            }

            const scrollY = window.scrollY;
            const containerTop = sidebarContainer.offsetTop;
            const containerHeight = sidebarContainer.offsetHeight;
            const sidebarHeight = sidebar.offsetHeight;
            const contentHeight = mainContent.offsetHeight;

            if (contentHeight < sidebarHeight) {
                return;
            }

            const startStickyPoint = containerTop - 32; // 2rem = 32px

            const endStickyPoint = containerTop + containerHeight - sidebarHeight - 32;

            sidebar.style.width = `${sidebarContainer.offsetWidth}px`;

            if (scrollY > startStickyPoint && scrollY < endStickyPoint) {
                sidebar.classList.add('is-sticky-fixed');
                sidebar.classList.remove('is-sticky-bottom');
            } else if (scrollY >= endStickyPoint) {
                sidebar.classList.remove('is-sticky-fixed');
                sidebar.classList.add('is-sticky-bottom');
            } else {
                sidebar.classList.remove('is-sticky-fixed', 'is-sticky-bottom');
            }
        };

        window.addEventListener('scroll', stickyLogic);
        window.addEventListener('resize', stickyLogic); 
    }
    const openMegamenuBtn = document.getElementById('open-megamenu-btn');
    const megamenuContainer = document.getElementById('megamenu-container');

    if (openMegamenuBtn) {

        openMegamenuBtn.addEventListener('click', (e) => {
            e.preventDefault();
            megamenuContainer.classList.toggle('active');
        });

        document.addEventListener('click', (e) => {
            if (!megamenuContainer.contains(e.target) && !openMegamenuBtn.contains(e.target)) {
                megamenuContainer.classList.remove('active');
            }
        });

        const mainCategoryLinks = document.querySelectorAll('.main-category-link');
        const subCategoryPanels = document.querySelectorAll('.sub-category-panel');

        mainCategoryLinks.forEach(link => {
            link.addEventListener('mouseover', () => {
                const targetId = link.dataset.target;
                mainCategoryLinks.forEach(l => l.classList.remove('active'));
                subCategoryPanels.forEach(p => p.classList.remove('active'));
                link.classList.add('active');
                document.getElementById(targetId).classList.add('active');
            });
        });
    }
});
// ==================== JavaScript Tooltip Logic (FINAL & GUARANTEED) ====================

