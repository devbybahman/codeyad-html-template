// ====== Theme Toggle Logic ======

// انتخاب عناصر لازم از صفحه
const desktopToggle = document.getElementById('theme-toggle-checkbox');
const mobileToggle = document.getElementById('mobile-theme-toggle-checkbox');
const body = document.body;

// تابع برای همگام‌سازی وضعیت هر دو دکمه
const syncToggles = (isLight) => {
    if (desktopToggle) desktopToggle.checked = isLight;
    if (mobileToggle) mobileToggle.checked = isLight;
};

// تابع برای اعمال تم
const applyTheme = (theme) => {
    if (theme === 'light') {
        body.classList.add('light-theme');
        syncToggles(false); // در تم روشن، چک‌باکس ما خاموش است
    } else {
        body.classList.add('dark-theme'); // برای اطمینان از وجود یکی از کلاس‌ها
        body.classList.remove('light-theme');
        syncToggles(true); // در تم تاریک، چک‌باکس روشن است
    }
};

// تغییر رنگ با توجه به انتخاب کاربر
const toggleTheme = () => {
    if (body.classList.contains('light-theme')) {
        localStorage.setItem('theme', 'dark');
        applyTheme('dark');
    } else {
        localStorage.setItem('theme', 'light');
        applyTheme('light');
    }
};

// هنگام بارگذاری صفحه، تم ذخیره شده را بررسی و اعمال کن
document.addEventListener('DOMContentLoaded', () => {
    // طبق طراحی شما، تم پیش‌فرض تاریک است (checkbox=checked)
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

// به هر دو دکمه event listener اضافه کن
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
    // ... کدهای قبلی تم و منو اینجا هستند ...

    // کد جدید برای اسلایدر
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
    // --- داده‌های نمونه برای جستجو (بر اساس دوره‌های شما) ---
    const mockData = [
        { title: 'آموزش جامع لاراول', url: 'course-page.html', img: 'https://codeyad.com/_ipx/w_600&f_webp&q_100&fit_contain/codeyad/assets/images/Courses/5f28d2f5-8c00-4f2f-a84f-250e95fe8121.webp' },
        { title: 'آموزش PHP', url: '#', img: 'https://codeyad.com/_ipx/w_600&f_webp&q_100&fit_contain/codeyad/assets/images/Courses/5f28d2f5-8c00-4f2f-a84f-250e95fe8121.webp' },
        { title: 'آموزش Python', url: '#', img: 'https://codeyad.com/_ipx/w_600&f_webp&q_100&fit_contain/codeyad/assets/images/Courses/5f28d2f5-8c00-4f2f-a84f-250e95fe8121.webp' },
        { title: 'آموزش طراحی سایت با HTML و CSS', url: '#', img: 'https://codeyad.com/_ipx/w_600&f_webp&q_100&fit_contain/codeyad/assets/images/Courses/5f28d2f5-8c00-4f2f-a84f-250e95fe8121.webp' },
        { title: 'آموزش React', url: '#', img: 'https://codeyad.com/_ipx/w_600&f_webp&q_100&fit_contain/codeyad/assets/images/Courses/5f28d2f5-8c00-4f2f-a84f-250e95fe8121.webp' },
        { title: 'آموزش Asp.Net Core', url: '#', img: 'https://codeyad.com/_ipx/w_600&f_webp&q_100&fit_contain/codeyad/assets/images/Courses/5f28d2f5-8c00-4f2f-a84f-250e95fe8121.webp' },
        { title: 'آموزش Django', url: '#', img: 'https://codeyad.com/_ipx/w_600&f_webp&q_100&fit_contain/codeyad/assets/images/Courses/5f28d2f5-8c00-4f2f-a84f-250e95fe8121.webp' },
    ];

    // --- عناصر DOM ---
    const desktopInput = document.getElementById('desktop-search-input');
    const desktopResults = document.getElementById('desktop-search-results');
    const mobileOpenBtn = document.querySelector('.mobile-search-btn');
    const mobileCloseBtn = document.getElementById('mobile-search-close-btn');
    const mobileSearchBar = document.getElementById('mobile-search-bar');
    const mobileInput = document.getElementById('mobile-search-input');
    const mobileResults = document.getElementById('mobile-search-results');

    // --- توابع ---
    const performSearch = (query) => {
        if (!query) return [];
        return mockData.filter(item => item.title.toLowerCase().includes(query.toLowerCase()));
    };

    const displayResults = (results, query, container) => {
        container.innerHTML = ''; // پاک کردن نتایج قبلی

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

    // بستن دراپ‌داون با کلیک در هر جای دیگر صفحه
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
    // ... کدهای قبلی تم، منو و اسلایدر "آخرین بروزرسانی‌ها" اینجا هستند ...

    // کد جدید برای اسلایدر پیشنهادات
    const suggestionsSwiper = new Swiper('.suggestions-slider', {
        loop: true,
        // این اسلایدر دکمه ندارد و فقط با کشیدن حرکت می‌کند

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
            // در حالت دسکتاپ به خاطر وجود کارت ثابت، تعداد کمتری نمایش میدهیم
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
    // ... کدهای قبلی برای تمام بخش‌ها اینجا هستند ...

    // کد جدید برای اسلایدر پرومو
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

        // ===== بخش جدید برای فعال‌سازی دکمه‌ها =====
        pagination: {
            el: '.swiper-pagination', // به Swiper می‌گوییم از این عنصر استفاده کن
            clickable: true,       // باعث می‌شود دکمه‌ها قابل کلیک باشند
        },
    });
    const heroSwiper = new Swiper('.hero-main-slider', {
        loop: true,
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        // پخش خودکار
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },

        // اتصال دکمه‌های چپ و راست
        navigation: {
            nextEl: '.hero-slider-next',
            prevEl: '.hero-slider-prev',
        },
    });

});
// ====== FAQ Accordion Logic ======
document.addEventListener('DOMContentLoaded', () => {
    // ... تمام کدهای قبلی شما اینجا هستند ...

    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const icon = item.querySelector('.faq-icon');

        question.addEventListener('click', () => {
            const currentlyActive = document.querySelector('.faq-item.active');

            // اگر آیتمی باز است و آن آیتم، آیتم فعلی نیست، آن را ببند
            if (currentlyActive && currentlyActive !== item) {
                currentlyActive.classList.remove('active');
                currentlyActive.querySelector('.faq-icon').textContent = '+';
            }

            // آیتم فعلی را باز یا بسته کن
            item.classList.toggle('active');

            // آیکون را تغییر بده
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
    // ... تمام کدهای قبلی شما اینجا هستند ...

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
    // ... تمام کدهای قبلی شما اینجا هستند ...

    const openVideoBtn = document.querySelector('.open-video-modal-btn');
    const videoModal = document.getElementById('video-trailer-modal');
    const closeVideoBtn = document.getElementById('video-modal-close-btn');
    const videoOverlay = videoModal.querySelector('.modal-overlay');
    const trailerIframe = document.getElementById('trailer-iframe');

    if (openVideoBtn) {
        // 1. خواندن آدرس کامل از HTML
        const baseVideoSrc = openVideoBtn.dataset.videoSrc;

        // 2. اضافه کردن پارامترهای پخش خودکار به آدرس خوانده شده
        const videoSrcWithParams = `${baseVideoSrc}?autoplay=1&rel=0`;

        const openModal = () => {
            trailerIframe.src = videoSrcWithParams; // تنظیم سورس نهایی
            videoModal.classList.add('visible');
        };

        const closeModal = () => {
            videoModal.classList.remove('visible');
            trailerIframe.src = ''; // متوقف کردن پخش ویدیو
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
    // ... تمام کدهای قبلی شما اینجا هستند ...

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
    // ... تمام کدهای قبلی شما اینجا هستند ...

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
    // ... تمام کدهای قبلی شما اینجا هستند ...

    const sidebar = document.querySelector('.sidebar-inner-sticky');
    const sidebarContainer = document.querySelector('.blog-sidebar');
    const mainContent = document.querySelector('.blog-grid-container');

    // این کد را فقط در صفحاتی اجرا کن که سایدبار بلاگ وجود دارد
    if (sidebar && sidebarContainer && mainContent) {

        const stickyLogic = () => {
            // فقط در حالت دسکتاپ این منطق را اجرا کن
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

            // اگر محتوای اصلی از سایدبار کوتاه‌تر باشد، نچسب
            if (contentHeight < sidebarHeight) {
                return;
            }

            // نقطه شروع چسبیدن (با فاصله 2rem)
            const startStickyPoint = containerTop - 32; // 2rem = 32px

            // نقطه پایان چسبیدن (انتهای کانتینر والد)
            const endStickyPoint = containerTop + containerHeight - sidebarHeight - 32;

            // تنظیم عرض سایدبار برای جلوگیری از به هم ریختن چیدمان
            sidebar.style.width = `${sidebarContainer.offsetWidth}px`;

            if (scrollY > startStickyPoint && scrollY < endStickyPoint) {
                // حالت چسبیده در وسط
                sidebar.classList.add('is-sticky-fixed');
                sidebar.classList.remove('is-sticky-bottom');
            } else if (scrollY >= endStickyPoint) {
                // حالت چسبیده به انتهای والد
                sidebar.classList.remove('is-sticky-fixed');
                sidebar.classList.add('is-sticky-bottom');
            } else {
                // حالت عادی در بالای صفحه
                sidebar.classList.remove('is-sticky-fixed', 'is-sticky-bottom');
            }
        };

        window.addEventListener('scroll', stickyLogic);
        window.addEventListener('resize', stickyLogic); // برای واکنش به تغییر سایز صفحه
    }
    const openMegamenuBtn = document.getElementById('open-megamenu-btn');
    const megamenuContainer = document.getElementById('megamenu-container');

    if (openMegamenuBtn) {

        openMegamenuBtn.addEventListener('click', (e) => {
            e.preventDefault();
            megamenuContainer.classList.toggle('active');
        });

        // بستن منو با کلیک در هر جای دیگر صفحه
        document.addEventListener('click', (e) => {
            if (!megamenuContainer.contains(e.target) && !openMegamenuBtn.contains(e.target)) {
                megamenuContainer.classList.remove('active');
            }
        });

        // جابجایی بین تب‌ها با هاور (این بخش بدون تغییر باقی می‌ماند)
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

