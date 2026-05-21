// Состояние галереи
let galleryState = {
    photos: [],
    currentTab: 'photos',
    currentPhotoIndex: -1,
    favorites: JSON.parse(localStorage.getItem('volmix_gallery_favorites') || '[]')
};

// Загрузка фото
function loadPhotos() {
    const cameraPhotos = JSON.parse(localStorage.getItem('volmix_camera_photos') || '[]');
    const galleryPhotos = JSON.parse(localStorage.getItem('volmix_gallery_photos') || '[]');
    
    // Объединяем все фото
    galleryState.photos = [...cameraPhotos, ...galleryPhotos];
    
    renderPhotos();
}

// Отрисовка фото
function renderPhotos() {
    const photosGrid = document.getElementById('photosGrid');
    const emptyGallery = document.getElementById('emptyGallery');
    
    let photosToShow = galleryState.photos;
    
    // Фильтрация по вкладкам
    if (galleryState.currentTab === 'favorites') {
        photosToShow = galleryState.photos.filter(p => 
            galleryState.favorites.includes(p.id)
        );
    }
    
    if (photosToShow.length === 0) {
        photosGrid.style.display = 'none';
        emptyGallery.style.display = 'flex';
        return;
    }
    
    photosGrid.style.display = 'grid';
    emptyGallery.style.display = 'none';
    
    photosGrid.innerHTML = photosToShow.map((photo, index) => `
        <div class="photo-item" onclick="openViewer(${index})">
            <img src="${photo.data}" alt="Фото ${index + 1}">
            ${galleryState.favorites.includes(photo.id) ? 
                '<span class="favorite-badge">⭐</span>' : ''}
        </div>
    `).join('');
}

// Открыть просмотр фото
function openViewer(index) {
    galleryState.currentPhotoIndex = index;
    const photo = galleryState.photos[index];
    
    document.getElementById('viewerImage').src = photo.data;
    document.getElementById('photoDate').textContent = 
        new Date(photo.date).toLocaleString();
    document.getElementById('photoViewer').style.display = 'flex';
}

// Закрыть просмотр
function closeViewer() {
    document.getElementById('photoViewer').style.display = 'none';
    galleryState.currentPhotoIndex = -1;
}

// Удалить текущее фото
function deleteCurrentPhoto() {
    if (galleryState.currentPhotoIndex >= 0) {
        const photo = galleryState.photos[galleryState.currentPhotoIndex];
        
        // Удаляем из всех хранилищ
        removePhotoFromStorage('volmix_camera_photos', photo.id);
        removePhotoFromStorage('volmix_gallery_photos', photo.id);
        
        galleryState.photos.splice(galleryState.currentPhotoIndex, 1);
        galleryState.favorites = galleryState.favorites.filter(id => id !== photo.id);
        saveFavorites();
        
        closeViewer();
        renderPhotos();
        showToast('Фото удалено');
    }
}

// Удалить фото из хранилища
function removePhotoFromStorage(key, photoId) {
    const photos = JSON.parse(localStorage.getItem(key) || '[]');
    const filtered = photos.filter(p => p.id !== photoId);
    localStorage.setItem(key, JSON.stringify(filtered));
}

// Переключить избранное
function toggleFavorite() {
    if (galleryState.currentPhotoIndex >= 0) {
        const photoId = galleryState.photos[galleryState.currentPhotoIndex].id;
        
        if (galleryState.favorites.includes(photoId)) {
            galleryState.favorites = galleryState.favorites.filter(id => id !== photoId);
            showToast('Удалено из избранного');
        } else {
            galleryState.favorites.push(photoId);
            showToast('Добавлено в избранное');
        }
        
        saveFavorites();
        renderPhotos();
    }
}

// Сохранить избранное
function saveFavorites() {
    localStorage.setItem('volmix_gallery_favorites', JSON.stringify(galleryState.favorites));
}

// Поделиться фото
function sharePhoto() {
    showToast('Поделиться (симуляция)');
}

// Редактировать фото
function editPhoto() {
    showToast('Редактирование (симуляция)');
}

// Переключение вкладок
function switchTab(tab, button) {
    galleryState.currentTab = tab;
    
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    button.classList.add('active');
    
    renderPhotos();
}

// Показать опции
function showOptions() {
    showToast('Опции галереи');
}

// Открыть камеру
function openCamera() {
    window.location.href = '../Camera/Visible.html';
}

// Toast уведомления
function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 10px 20px;
        border-radius: 25px;
        font-size: 0.85rem;
        z-index: 1000;
        animation: fadeIn 0.3s ease;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
}

// Навигация
function goBack() {
    window.location.href = '../Style_Mistora/Menu.html';
}

// Свайпы в просмотрщике
let touchStartX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
}, { passive: true });

document.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchEndX - touchStartX;
    
    if (Math.abs(diff) > 80) {
        if (diff > 0 && galleryState.currentPhotoIndex > 0) {
            openViewer(galleryState.currentPhotoIndex - 1);
        } else if (diff < 0 && galleryState.currentPhotoIndex < galleryState.photos.length - 1) {
            openViewer(galleryState.currentPhotoIndex + 1);
        }
    }
});

// Клавиши
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (document.getElementById('photoViewer').style.display === 'flex') {
            closeViewer();
        } else {
            goBack();
        }
    }
    if (e.key === 'ArrowLeft' && galleryState.currentPhotoIndex > 0) {
        openViewer(galleryState.currentPhotoIndex - 1);
    }
    if (e.key === 'ArrowRight' && galleryState.currentPhotoIndex < galleryState.photos.length - 1) {
        openViewer(galleryState.currentPhotoIndex + 1);
    }
});

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    loadPhotos();
    console.log('✅ Галерея загружена');
});