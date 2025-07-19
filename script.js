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
