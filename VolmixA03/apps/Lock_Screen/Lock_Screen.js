// Обновление часов
function updateLockClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const timeString = `${hours}:${minutes}`;
    
    const lockTime = document.getElementById('lockTime');
    if (lockTime) lockTime.textContent = timeString;
    
    const statusTime = document.getElementById('statusTime');
    if (statusTime) statusTime.textContent = timeString;
    
    const lockDate = document.getElementById('lockDate');
    if (lockDate) {
        const options = { weekday: 'long', day: 'numeric', month: 'long' };
        lockDate.textContent = now.toLocaleDateString('ru-RU', options);
    }
}

setInterval(updateLockClock, 1000);
updateLockClock();

// Разблокировка
function unlockPhone() {
    const container = document.querySelector('.phone-container');
    
    if (container) {
        container.style.transform = 'scale(1.05)';
        container.style.opacity = '0';
        container.style.transition = 'all 0.3s ease';
    }
    
    setTimeout(() => {
        window.location.href = '../Style_Mistora/Menu.html';
    }, 300);
}

// Разблокировка с переходом в приложение
function unlockToApp(appName) {
    const apps = {
        'Camera': '../Camera/Visible.html',
        'Phone_Manager': '../Phone_Manager/Visible.html'
    };
    
    const container = document.querySelector('.phone-container');
    if (container) {
        container.style.opacity = '0';
        container.style.transition = 'opacity 0.3s ease';
    }
    
    setTimeout(() => {
        if (apps[appName]) {
            window.location.href = apps[appName];
        } else {
            window.location.href = '../Style_Mistora/Menu.html';
        }
    }, 300);
}

// ============ СВАЙП ВВЕРХ ДЛЯ РАЗБЛОКИРОВКИ ============
let touchStartY = 0;
let touchStartX = 0;
let isSwiping = false;

// Начало касания
document.addEventListener('touchstart', function(e) {
    touchStartY = e.touches[0].clientY;
    touchStartX = e.touches[0].clientX;
    isSwiping = true;
}, { passive: true });

// Движение пальца
document.addEventListener('touchmove', function(e) {
    if (!isSwiping) return;
    
    const currentY = e.touches[0].clientY;
    const diffY = touchStartY - currentY;
    
    // Если свайп вверх больше 50px, показываем подсказку
    if (diffY > 50) {
        const swipeHint = document.querySelector('.swipe-hint');
        if (swipeHint) {
            swipeHint.textContent = 'Отпустите для разблокировки';
            swipeHint.style.color = '#a29bfe';
        }
    }
}, { passive: true });

// Конец касания
document.addEventListener('touchend', function(e) {
    if (!isSwiping) return;
    isSwiping = false;
    
    const touchEndY = e.changedTouches[0].clientY;
    const touchEndX = e.changedTouches[0].clientX;
    
    const diffY = touchStartY - touchEndY;
    const diffX = Math.abs(touchStartX - touchEndX);
    
    // Свайп вверх (вертикальный, не горизонтальный)
    if (diffY > 80 && diffY > diffX) {
        unlockPhone();
    }
    
    // Сброс подсказки
    const swipeHint = document.querySelector('.swipe-hint');
    if (swipeHint) {
        swipeHint.textContent = '↑ Свайп вверх';
        swipeHint.style.color = '#6C5CE7';
    }
});

// ============ СВАЙП ВЛЕВО/ВПРАВО ДЛЯ ПРИЛОЖЕНИЙ ============
document.addEventListener('touchend', function(e) {
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    
    const diffX = touchEndX - touchStartX;
    const diffY = Math.abs(touchStartY - touchEndY);
    
    // Свайп влево - камера
    if (diffX < -80 && Math.abs(diffX) > diffY) {
        unlockToApp('Camera');
    }
    
    // Свайп вправо - телефон
    if (diffX > 80 && diffX > diffY) {
        unlockToApp('Phone_Manager');
    }
});

// ============ МЫШЬ ДЛЯ КОМПЬЮТЕРА ============
let mouseStartY = 0;
let mouseIsDown = false;

document.addEventListener('mousedown', function(e) {
    mouseStartY = e.clientY;
    mouseIsDown = true;
});

document.addEventListener('mousemove', function(e) {
    if (!mouseIsDown) return;
    
    const diffY = mouseStartY - e.clientY;
    
    if (diffY > 50) {
        const swipeHint = document.querySelector('.swipe-hint');
        if (swipeHint) {
            swipeHint.textContent = 'Отпустите для разблокировки';
            swipeHint.style.color = '#a29bfe';
        }
    }
});

document.addEventListener('mouseup', function(e) {
    if (!mouseIsDown) return;
    mouseIsDown = false;
    
    const diffY = mouseStartY - e.clientY;
    
    if (diffY > 80) {
        unlockPhone();
    }
    
    const swipeHint = document.querySelector('.swipe-hint');
    if (swipeHint) {
        swipeHint.textContent = '↑ Свайп вверх';
        swipeHint.style.color = '#6C5CE7';
    }
});

// ============ КЛАВИШИ ============
document.addEventListener('keydown', function(e) {
    switch(e.key) {
        case 'Enter':
        case ' ':
            e.preventDefault();
            unlockPhone();
            break;
        case 'ArrowUp':
            e.preventDefault();
            unlockPhone();
            break;
        case 'ArrowLeft':
            e.preventDefault();
            unlockToApp('Camera');
            break;
        case 'ArrowRight':
            e.preventDefault();
            unlockToApp('Phone_Manager');
            break;
    }
});

console.log('✅ Lock Screen загружен');
console.log('📱 Volmix S03 • MiStoraOS 10.0');
console.log('👆 Свайп вверх - разблокировка');
console.log('👈 Свайп влево - камера');
console.log('👉 Свайп вправо - телефон');