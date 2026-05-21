// Обновление времени
function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const timeString = `${hours}:${minutes}`;
    
    const timeDisplay = document.getElementById('timeDisplay');
    if (timeDisplay) timeDisplay.textContent = timeString;
    
    const statusTime = document.getElementById('statusTime');
    if (statusTime) statusTime.textContent = timeString;
    
    const dateDisplay = document.getElementById('dateDisplay');
    if (dateDisplay) {
        const options = { weekday: 'long', day: 'numeric', month: 'long' };
        dateDisplay.textContent = now.toLocaleDateString('ru-RU', options);
    }
}

setInterval(updateClock, 1000);
updateClock();

// Открытие приложений
function openApp(appName) {
    const apps = {
        'Phone_Manager': '../Phone_Manager/Visible.html',
        'Number_Phone': '../Number_Phone/Visible.html',
        'Camera': '../Camera/Visible.html',
        'Gallery': '../Gallery/Visible.html',
        'Snake_Game': '../Snake_Game/Visible.html',
        'Test_Key_Board': '../Test_Key_Board/Visible.html',
        'Steptup': '../Steptup/Visible.html',
        'Setings': '../Setings/Visible.html',
        'app_store': '../app_store/Visible.html'
    };
    
    if (apps[appName]) {
        window.location.href = apps[appName];
    }
}

// Toast уведомления
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
}

// Последние приложения
function showRecentApps() {
    showToast('Последние приложения');
}

// Проверка первой настройки
function checkFirstSetup() {
    const setupCompleted = localStorage.getItem('volmix_setup_completed');
    if (!setupCompleted) {
        setTimeout(() => {
            showToast('Запустите настройку в Настройках');
        }, 3000);
    }
}

// Инициализация
document.addEventListener('DOMContentLoaded', function() {
    checkFirstSetup();
    console.log('✅ Volmix S03 загружен');
    console.log('📱 MiStoraOS 10.0');
    console.log('📂 Приложения: Телефон, Номера, Камера, Галерея, Змейка, Клавиатура, Настройки, Магазин');
});