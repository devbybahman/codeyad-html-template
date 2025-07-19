// انتخاب عناصر لازم از صفحه
const themeToggle = document.getElementById('theme-toggle-checkbox');
const body = document.body;

// تابع برای اعمال تم
const applyTheme = (theme) => {
    if (theme === 'light') {
        body.classList.add('light-theme');
        themeToggle.checked = true;
    } else {
        body.classList.remove('light-theme');
        themeToggle.checked = false;
    }
};

// هنگام بارگذاری صفحه، تم ذخیره شده را بررسی و اعمال کن
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme') || 'dark'; // اگر تمی ذخیره نشده بود، پیش‌فرض را تاریک بگذار
    applyTheme(savedTheme);
});

// به دکمه تغییر تم یک event listener اضافه کن
themeToggle.addEventListener('change', () => {
    if (themeToggle.checked) {
        applyTheme('light');
        localStorage.setItem('theme', 'light'); // انتخاب کاربر را ذخیره کن
    } else {
        applyTheme('dark');
        localStorage.setItem('theme', 'dark'); // انتخاب کاربر را ذخیره کن
    }
});
