// Мобильное меню
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navList = document.getElementById('navList');

if (mobileMenuBtn && navList) {
    mobileMenuBtn.addEventListener('click', () => {
        navList.classList.toggle('active');
        mobileMenuBtn.innerHTML = navList.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });

    // Закрытие меню при клике вне его
    document.addEventListener('click', (e) => {
        if (!navList.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
            navList.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });

    // Закрытие меню при клике на ссылку
    document.querySelectorAll('.nav-list a').forEach(link => {
        link.addEventListener('click', () => {
            navList.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
}

// Плавная прокрутка
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Анимация появления элементов при скролле
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Наблюдаем за карточками
document.querySelectorAll('.about-card, .course-card, .project-card, .tech-item, .partner-item, .gallery-item').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Форма обратной связи
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Здесь можно добавить отправку формы
        const submitBtn = this.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        
        // Имитация отправки
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Отправка...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            alert('Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.');
            contactForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

// Динамическое обновление года в футере
document.addEventListener('DOMContentLoaded', () => {
    const yearElements = document.querySelectorAll('.footer-bottom p');
    const currentYear = new Date().getFullYear();
    
    yearElements.forEach(element => {
        element.innerHTML = element.innerHTML.replace('2025', currentYear);
    });
    
    // Добавляем эффект параллакса для героя
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroSection = document.querySelector('.hero-section');
        
        if (heroSection && scrolled < heroSection.offsetHeight) {
            const rate = scrolled * 0.5;
            heroSection.style.backgroundPositionY = rate + 'px';
        }
    });
    
    // Предзагрузка изображений
    const imagesToPreload = [
        'https://github.com/Kusmanito/ppphoto/blob/main/photo_2025-12-28_21-40-34.jpg?raw=true',
        'https://github.com/Kusmanito/ppphoto/blob/main/photo_2025-12-23_10-56-40.jpg?raw=true',
        'https://github.com/Kusmanito/ppphoto/blob/main/certificate-code-future.jpg?raw=true',
        'https://github.com/Kusmanito/ppphoto/blob/main/photo_2025-12-08_16-09-07%20(2).jpg?raw=true'
    ];
    
    imagesToPreload.forEach(src => {
        const img = new Image();
        img.src = src;
    });
    
    // Управление галереей (раскрытие/скрытие)
    const toggleGalleryBtn = document.getElementById('toggleGallery');
    const gallerySection = document.querySelector('.gallery-section');
    const galleryGrid = document.querySelector('.gallery-grid');
    
    if (toggleGalleryBtn && gallerySection && galleryGrid) {
        toggleGalleryBtn.addEventListener('click', () => {
            gallerySection.classList.toggle('collapsed');
            
            if (gallerySection.classList.contains('collapsed')) {
                toggleGalleryBtn.innerHTML = '<span>Показать галерею</span><i class="fas fa-chevron-down"></i>';
            } else {
                toggleGalleryBtn.innerHTML = '<span>Скрыть галерею</span><i class="fas fa-chevron-up"></i>';
            }
        });
    }
});

// Анимация для 3D карточек технологий
const techItems = document.querySelectorAll('.tech-item');
techItems.forEach(item => {
    item.addEventListener('mousemove', (e) => {
        const rect = item.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 25;
        const rotateY = (centerX - x) / 25;
        
        item.style.transform = `translateY(-15px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateY(-15px) rotateX(5deg) rotateY(5deg)';
    });
});