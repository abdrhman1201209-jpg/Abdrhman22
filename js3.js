// ==================== JavaScript منفصل كامل ====================
const totalPages = 16;
let currentPage = 0;

// ==================== وظيفة التنقل الأساسية ====================
function goTo(pageNumber) {
    // التحقق من صحة الرقم
    if (pageNumber < 0 || pageNumber >= totalPages) return;

    try {
        // إخفاء جميع الصفحات
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });

        // إظهار الصفحة المطلوبة
        const targetPage = document.querySelectorAll('.page')[pageNumber];
        if (targetPage) {
            targetPage.classList.add('active');

            // تحديث المتغيرات البصرية
            currentPage = pageNumber;
            updateProgress();
            updateCounter();
            updateMenuActive();

            // إغلاق القائمة في الجوال
            if (window.innerWidth <= 768) {
                document.getElementById('sidebar').classList.remove('show');
            }

            // التمرير لأعلى
            window.scrollTo({ top: 0, behavior: 'smooth' });

            // إظهار إشعار
            const title = targetPage.querySelector('h2').textContent;
            showNotification(`✅ تم الانتقال إلى: ${title}`, 'success');
        }
    } catch (error) {
        console.error('Error in goTo function:', error);
        showNotification('❌ حدث خطأ أثناء التنقل', 'error');
    }
}

// ==================== أزرار التحكم ====================
function nextPage() {
    if (currentPage < totalPages - 1) {
        goTo(currentPage + 1);
    } else {
        showNotification('🎉 تهانينا! لقد وصلت إلى نهاية الدليل', 'success');
    }
}

function prevPage() {
    if (currentPage > 0) {
        goTo(currentPage - 1);
    } else {
        showNotification('📖 أنت في البداية', 'info');
    }
}

// ==================== التحديثات البصرية ====================
function updateProgress() {
    const progress = ((currentPage + 1) / totalPages) * 100;
    document.getElementById('progress-bar').style.width = progress + '%';
}

function updateCounter() {
    document.getElementById('counter').textContent = `${currentPage + 1} / ${totalPages}`;
}

function updateMenuActive() {
    const menuItems = document.querySelectorAll('#menu li');
    menuItems.forEach((item, index) => {
        item.classList.toggle('active', index === currentPage);
    });
}

// ==================== قائمة الجوال ====================
function toggleMenu() {
    document.getElementById('sidebar').classList.toggle('show');
}

// ==================== البحث ====================
function searchContent() {
    const searchTerm = document.getElementById('search').value.toLowerCase();
    const menuItems = document.querySelectorAll('#menu li');

    menuItems.forEach(item => {
        const keywords = item.getAttribute('data-keywords');
        const text = item.textContent.toLowerCase();

        if (keywords && keywords.toLowerCase().includes(searchTerm) ||
            text.includes(searchTerm) ||
            searchTerm === '') {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}

// ==================== إشعارات مخصصة ====================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // أنماط CSS
    notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 20px;
    border-radius: 8px;
    color: white;
    font-weight: 600;
    z-index: 3000;
    transform: translateX(100%);
    transition: transform 0.3s ease;
    max-width: 300px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.3);
  `;

    // ألوان حسب النوع
    const colors = {
        info: '#38bdf8',
        success: '#22c55e',
        warning: '#f59e0b',
        error: '#ef4444'
    };

    notification.style.background = colors[type] || colors.info;

    document.body.appendChild(notification);

    // ظهور الإشعار
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // إخفاء الإشعار
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// ==================== التهيئة الأولية ====================
document.addEventListener('DOMContentLoaded', function () {
    // تهيئة الصفحة الأولى
    goTo(0);

    // تهيئة Prism.js
    if (typeof Prism !== 'undefined') {
        Prism.highlightAll();
    }
});

// ==================== دعم لوحة المفاتيح ====================
document.addEventListener('keydown', function (e) {
    // السهم الأيمن للتالي
    if (e.key === 'ArrowRight') {
        nextPage();
    }
    // السهم الأيسر للسابق
    else if (e.key === 'ArrowLeft') {
        prevPage();
    }
});

// ==================== نهاية الكود ====================