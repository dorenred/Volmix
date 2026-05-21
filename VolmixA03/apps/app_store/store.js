// База данных приложений магазина Volmix Store
const storeApps = [
    {
        id: 1,
        name: 'MiStora Cleaner',
        icon: '🧹',
        developer: 'Volmix Team',
        rating: '4.8 ★',
        size: '15 MB',
        category: 'tools',
        installed: false,
        description: 'Очистка системы и оптимизация памяти'
    },
    {
        id: 2,
        name: 'Volmix Cloud',
        icon: '☁️',
        developer: 'Volmix Inc.',
        rating: '4.5 ★',
        size: '45 MB',
        category: 'tools',
        installed: false,
        description: 'Облачное хранилище для ваших файлов'
    },
    {
        id: 3,
        name: 'MiStora Notes',
        icon: '📝',
        developer: 'MiStora Apps',
        rating: '4.9 ★',
        size: '8 MB',
        category: 'tools',
        installed: false,
        description: 'Заметки и списки задач'
    },
    {
        id: 4,
        name: 'Volmix Camera Pro',
        icon: '📸',
        developer: 'Volmix Team',
        rating: '4.6 ★',
        size: '32 MB',
        category: 'tools',
        installed: false,
        description: 'Профессиональная камера с фильтрами'
    },
    {
        id: 5,
        name: 'Pixel Quest',
        icon: '🎮',
        developer: 'GameStudio X',
        rating: '4.7 ★',
        size: '128 MB',
        category: 'games',
        installed: false,
        description: 'Приключенческая игра в пиксельном стиле'
    },
    {
        id: 6,
        name: 'Speed Racing',
        icon: '🏎️',
        developer: 'Fast Games',
        rating: '4.3 ★',
        size: '95 MB',
        category: 'games',
        installed: false,
        description: 'Гоночный симулятор'
    },
    {
        id: 7,
        name: 'VolChat',
        icon: '💬',
        developer: 'Volmix Social',
        rating: '4.4 ★',
        size: '55 MB',
        category: 'social',
        installed: false,
        description: 'Мессенджер для общения с друзьями'
    },
    {
        id: 8,
        name: 'MiStora Share',
        icon: '🔄',
        developer: 'MiStora Apps',
        rating: '4.2 ★',
        size: '22 MB',
        category: 'social',
        installed: false,
        description: 'Обмен файлами и медиа'
    }
];

let currentCategory = 'all';
let searchQuery = '';

// Загрузка сохранённых приложений
function loadInstalledApps() {
    const saved = localStorage.getItem('volmix_installed_apps');
    if (saved) {
        const installedIds = JSON.parse(saved);
        storeApps.forEach(app => {
            app.installed = installedIds.includes(app.id);
        });
    }
}

// Сохранение установленных приложений
function saveInstalledApps() {
    const installedIds = storeApps
        .filter(app => app.installed)
        .map(app => app.id);
    localStorage.setItem('volmix_installed_apps', JSON.stringify(installedIds));
}

// Отрисовка приложений
function renderStore() {
    const storeContainer = document.getElementById('storeApps');
    if (!storeContainer) {
        console.error('Контейнер storeApps не найден');
        return;
    }

    // Очищаем контейнер
    storeContainer.innerHTML = '';

    // Фильтруем приложения
    let filteredApps = storeApps;

    if (currentCategory !== 'all') {
        filteredApps = filteredApps.filter(app => app.category === currentCategory);
    }

    if (searchQuery) {
        filteredApps = filteredApps.filter(app => 
            app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            app.developer.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    // Показываем сообщение если ничего не найдено
    if (filteredApps.length === 0) {
        storeContainer.innerHTML = `
            <div style="text-align: center; color: #888; padding: 40px;">
                <div style="font-size: 3rem;">📦</div>
                <p style="margin-top: 15px;">Приложения не найдены</p>
            </div>
        `;
        return;
    }

    // Отрисовываем карточки приложений
    filteredApps.forEach(app => {
        const appElement = document.createElement('div');
        appElement.className = 'store-app';
        appElement.innerHTML = `
            <div class="app-icon-large">${app.icon}</div>
            <div class="app-details">
                <div class="app-name">${app.name}</div>
                <div class="app-developer">${app.developer}</div>
                <div class="app-rating">${app.rating}</div>
                <div class="app-size">${app.size} • ${app.description}</div>
            </div>
            <button class="install-btn ${app.installed ? 'installed' : ''}" 
                    onclick="installApp(${app.id})">
                ${app.installed ? '✓ Установлено' : 'Установить'}
            </button>
        `;
        storeContainer.appendChild(appElement);
    });
}

// Установка приложения
function installApp(appId) {
    const app = storeApps.find(a => a.id === appId);
    if (!app) return;

    if (app.installed) {
        // Удаление
        if (confirm(`Удалить "${app.name}"?`)) {
            app.installed = false;
            saveInstalledApps();
            renderStore();
            showNotification(`"${app.name}" удалено`);
        }
    } else {
        // Установка
        const btn = event.target;
        btn.textContent = '...';
        btn.disabled = true;

        // Имитация загрузки
        setTimeout(() => {
            app.installed = true;
            saveInstalledApps();
            renderStore();
            showNotification(`"${app.name}" установлено!`);
        }, 1500);
    }
}

// Фильтрация по категориям
function filterByCategory(category, buttonElement) {
    currentCategory = category;
    
    // Обновляем активную кнопку
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    if (buttonElement) {
        buttonElement.classList.add('active');
    }
    
    renderStore();
}

// Поиск
function searchApps() {
    const searchBar = document.getElementById('searchBar');
    if (searchBar.style.display === 'none') {
        searchBar.style.display = 'flex';
        document.getElementById('searchInput').focus();
    } else {
        closeSearch();
    }
}

function closeSearch() {
    document.getElementById('searchBar').style.display = 'none';
    document.getElementById('searchInput').value = '';
    searchQuery = '';
    renderStore();
}

function filterApps() {
    searchQuery = document.getElementById('searchInput').value;
    renderStore();
}

// Уведомления
function showNotification(message) {
    // Создаём toast
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(108, 92, 231, 0.9);
        color: white;
        padding: 12px 24px;
        border-radius: 25px;
        font-size: 0.9rem;
        z-index: 1000;
        animation: slideUp 0.3s ease;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideDown 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

// Возврат в меню
function goBackToMenu() {
    window.location.href = '../Style_Mistora/Menu.html';
}

// Добавляем анимации
const style = document.createElement('style');
style.textContent = `
    @keyframes slideUp {
        from { transform: translateX(-50%) translateY(20px); opacity: 0; }
        to { transform: translateX(-50%) translateY(0); opacity: 1; }
    }
    @keyframes slideDown {
        from { transform: translateX(-50%) translateY(0); opacity: 1; }
        to { transform: translateX(-50%) translateY(20px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
    loadInstalledApps();
    renderStore();
    console.log('Volmix Store загружен');
});