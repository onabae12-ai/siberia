function initThemeChanger() {
    const changeThemeBtn = document.getElementById('changeThemeBtn');
    const body = document.body;
    
    // Массив цветовых схем
    const themes = [
        'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
        'linear-gradient(135deg, #8360c3 0%, #2ebf91 100%)',
        'linear-gradient(135deg, #eb3349 0%, #f45c43 100%)'
    ];
    
    let currentTheme = 0;
    
    changeThemeBtn.addEventListener('click', function() {
        currentTheme = (currentTheme + 1) % themes.length;
        body.style.background = themes[currentTheme];
    });
}

function initGallery() {
    const shuffleBtn = document.getElementById('shuffleBtn');
    const galleryGrid = document.getElementById('galleryGrid');
    const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));

    shuffleBtn.addEventListener('click', function() {
        // Fisher-Yates shuffle algorithm
        for (let i = galleryItems.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [galleryItems[i], galleryItems[j]] = [galleryItems[j], galleryItems[i]];
        }
        
        // Переставляем элементы в DOM
        galleryItems.forEach(item => {
            galleryGrid.appendChild(item);
        });
    });
}

function initAccordion() {
    const accordionItems = document.querySelectorAll('.accordion-item');
    
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        const content = item.querySelector('.accordion-content');
        const icon = item.querySelector('.accordion-icon');
        
        header.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Закрываем все элементы
            accordionItems.forEach(accItem => {
                accItem.classList.remove('active');
                const accContent = accItem.querySelector('.accordion-content');
                const accIcon = accItem.querySelector('.accordion-icon');
                accContent.style.maxHeight = null;
                accIcon.textContent = '+';
            });
            
            // Открываем текущий элемент, если он был закрыт
            if (!isActive) {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
                icon.textContent = '−';
            }
        });
    });
}

function initModal() {
    const modal = document.getElementById('modal');
    const showModalBtn = document.getElementById('showModalBtn');
    const closeModal = document.querySelector('.modal-close');
    
    if (!showModalBtn) return; // Если кнопки нет, выходим
    
    // Открытие модального окна
    showModalBtn.addEventListener('click', function() {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });
    
    // Закрытие модального окна
    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    // Закрытие при клике вне модального окна
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Закрытие по клавише Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

function initProgressBar() {
    const progressFill = document.getElementById('progressFill');
    const progressUp = document.getElementById('progressUp');
    const progressDown = document.getElementById('progressDown');
    
    if (!progressFill || !progressUp || !progressDown) return;
    
    let progress = 0;
    
    function updateProgress() {
        progressFill.style.width = progress + '%';
        progressFill.textContent = progress + '%';
    }
    
    progressUp.addEventListener('click', function() {
        if (progress < 100) {
            progress += 10;
            updateProgress();
        }
    });
    
    progressDown.addEventListener('click', function() {
        if (progress > 0) {
            progress -= 10;
            updateProgress();
        }
    });
    
    updateProgress();
}

function initAnimatedTitle() {
    const heroTitle = document.getElementById('heroTitle');
    
    if (!heroTitle) return;
    
    const texts = [
        'Добро пожаловать!',
        'Изучаем веб-разработку',
        'Создаем интерактивность'
    ];
    let currentIndex = 0;
    
    function changeTitle() {
        heroTitle.style.opacity = '0';
        heroTitle.style.transform = 'translateY(-20px)';
        
        setTimeout(() => {
            currentIndex = (currentIndex + 1) % texts.length;
            heroTitle.textContent = texts[currentIndex];
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
        }, 300);
    }
    
    // Меняем заголовок каждые 3 секунды
    setInterval(changeTitle, 3000);
}

// Вызываем все функции после загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    initThemeChanger();
    initGallery();
    initAccordion();
    initModal();
    initProgressBar();
    initAnimatedTitle();
});