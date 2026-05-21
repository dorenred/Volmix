// Состояние камеры
let cameraState = {
    mode: 'photo',
    flash: false,
    facing: 'back',
    photos: [],
    lastPhoto: null
};

// Загружаем сохранённые фото
function loadPhotos() {
    const saved = localStorage.getItem('volmix_camera_photos');
    if (saved) {
        cameraState.photos = JSON.parse(saved);
        if (cameraState.photos.length > 0) {
            cameraState.lastPhoto = cameraState.photos[cameraState.photos.length - 1];
            updateGalleryPreview();
        }
    }
}

// Сохраняем фото
function savePhotos() {
    localStorage.setItem('volmix_camera_photos', JSON.stringify(cameraState.photos));
}

// Сделать фото
function takePhoto() {
    const indicator = document.getElementById('captureIndicator');
    const viewfinder = document.getElementById('viewfinder');
    
    // Эффект вспышки
    indicator.classList.add('flash');
    setTimeout(() => indicator.classList.remove('flash'), 100);
    
    // Создаём фото (градиент как имитация)
    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');
    
    // Случайный градиент для имитации фото
    const colors = [
        ['#667eea', '#764ba2'],
        ['#f093fb', '#f5576c'],
        ['#4facfe', '#00f2fe'],
        ['#43e97b', '#38f9d7'],
        ['#fa709a', '#fee140'],
        ['#a18cd1', '#fbc2eb'],
        ['#fad0c4', '#ffd1ff'],
        ['#ffecd2', '#fcb69f']
    ];
    
    const randomColors = colors[Math.floor(Math.random() * colors.length)];
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, randomColors[0]);
    gradient.addColorStop(1, randomColors[1]);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Добавляем дату
    ctx.fillStyle = 'white';
    ctx.font = '20px system-ui';
    ctx.fillText(new Date().toLocaleString(), 20, 580);
    
    // Сохраняем фото
    const photoData = canvas.toDataURL();
    const photo = {
        id: Date.now(),
        data: photoData,
        date: new Date().toISOString(),
        location: 'Volmix S03'
    };
    
    cameraState.photos.push(photo);
    cameraState.lastPhoto = photo;
    savePhotos();
    updateGalleryPreview();
    
    // Показываем фото
    showCapturedPhoto(photoData);
    
    // Вибрация (если поддерживается)
    if (navigator.vibrate) {
        navigator.vibrate(50);
    }
}

// Показать захваченное фото
function showCapturedPhoto(data) {
    const capturedPhoto = document.getElementById('capturedPhoto');
    const photoPreview = document.getElementById('photoPreview');
    const photoReview = document.getElementById('photoReview');
    
    photoPreview.src = data;
    capturedPhoto.style.display = 'flex';
    photoReview.style.display = 'block';
    
    // Автоматически скрыть через 2 секунды
    setTimeout(() => {
        capturedPhoto.style.display = 'none';
        photoReview.style.display = 'none';
    }, 2000);
}

// Обновить превью галереи
function updateGalleryPreview() {
    const preview = document.getElementById('galleryPreview');
    if (cameraState.lastPhoto) {
        preview.innerHTML = `<img src="${cameraState.lastPhoto.data}" alt="Последнее фото">`;
    }
}

// Переключение режимов
function switchMode(mode) {
    cameraState.mode = mode;
    
    document.querySelectorAll('.mode').forEach(m => m.classList.remove('active'));
    event.target.classList.add('active');
    
    showToast(`Режим: ${mode === 'video' ? 'Видео' : mode === 'portrait' ? 'Портрет' : 'Фото'}`);
}

// Переключение вспышки
function toggleFlash() {
    cameraState.flash = !cameraState.flash;
    const flashBtn = document.getElementById('flashBtn');
    flashBtn.textContent = cameraState.flash ? '⚡' : '🔅';
    showToast(cameraState.flash ? 'Вспышка включена' : 'Вспышка выключена');
}

// Переключение камеры
function switchCamera() {
    cameraState.facing = cameraState.facing === 'back' ? 'front' : 'back';
    showToast(cameraState.facing === 'front' ? 'Фронтальная камера' : 'Основная камера');
}

// Открыть галерею
function openGallery() {
    window.location.href = '../Gallery/Visible.html';
}

// Закрыть просмотр
function closeReview() {
    document.getElementById('capturedPhoto').style.display = 'none';
    document.getElementById('photoReview').style.display = 'none';
}

// Удалить фото
function deletePhoto() {
    if (cameraState.photos.length > 0) {
        cameraState.photos.pop();
        cameraState.lastPhoto = cameraState.photos.length > 0 ? 
            cameraState.photos[cameraState.photos.length - 1] : null;
        savePhotos();
        updateGalleryPreview();
        closeReview();
        showToast('Фото удалено');
    }
}

// Сохранить фото
function savePhoto() {
    if (cameraState.lastPhoto) {
        // Имитация сохранения в галерею
        let galleryPhotos = JSON.parse(localStorage.getItem('volmix_gallery_photos') || '[]');
        galleryPhotos.push(cameraState.lastPhoto);
        localStorage.setItem('volmix_gallery_photos', JSON.stringify(galleryPhotos));
        showToast('Фото сохранено в галерею');
    }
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

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    loadPhotos();
    console.log('✅ Камера загружена');
});