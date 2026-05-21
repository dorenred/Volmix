var settings = {
    wifi: true,
    wifiNetwork: 'Volmix_Network_5G',
    bluetooth: false,
    brightness: 'auto',
    volume: 70,
    battery: 95,
    storage: {
        total: 256,
        free: 210
    }
};

function toggleSetting(setting) {
    if (setting === 'wifi') {
        settings.wifi = !settings.wifi;
        document.getElementById('wifiValue').textContent = 
            settings.wifi ? settings.wifiNetwork : 'Выключено';
        showToast(settings.wifi ? 'Wi-Fi включён' : 'Wi-Fi выключен');
    }
    if (setting === 'bluetooth') {
        settings.bluetooth = !settings.bluetooth;
        document.getElementById('btValue').textContent = 
            settings.bluetooth ? 'Включено' : 'Выключено';
        showToast(settings.bluetooth ? 'Bluetooth включён' : 'Bluetooth выключен');
    }
}

function searchSettings() {
    var searchSection = document.getElementById('searchSection');
    if (searchSection.style.display === 'none') {
        searchSection.style.display = 'block';
        document.getElementById('settingsSearch').focus();
    } else {
        searchSection.style.display = 'none';
    }
}

function filterSettings() {
    var query = document.getElementById('settingsSearch').value.toLowerCase();
    var items = document.querySelectorAll('.setting-item');
    
    for (var i = 0; i < items.length; i++) {
        var text = items[i].textContent.toLowerCase();
        if (text.indexOf(query) !== -1) {
            items[i].style.display = 'flex';
        } else {
            items[i].style.display = 'none';
        }
    }
}

function showDisplaySettings() {
    showToast('Дисплей: AMOLED 120 Гц');
}

function showBatteryInfo() {
    showToast('Батарея: 5000 мАч (' + settings.battery + '%)');
}

function showStorageInfo() {
    showToast('Память: свободно ' + settings.storage.free + ' из ' + settings.storage.total + ' ГБ');
}

function showAbout() {
    alert('Volmix S03\nMiStoraOS 10.0\nПроцессор: Volmix A16\nRAM: 12 ГБ\nПамять: 256 ГБ\nДисплей: AMOLED 120 Гц');
}

function checkUpdates() {
    showToast('Установлена последняя версия MiStoraOS 10.0');
}

function runSetupWizard() {
    if (confirm('Запустить мастер начальной настройки?')) {
        window.location.href = '../Steptup/Visible.html';
    }
}

// Сброс телефона
function resetPhone() {
    var modal = document.getElementById('resetModal');
    if (modal) {
        modal.classList.add('show');
    }
}

function closeResetModal() {
    var modal = document.getElementById('resetModal');
    if (modal) {
        modal.classList.remove('show');
    }
}

function confirmReset() {
    console.log('Начат сброс настроек...');
    
    // Очищаем все данные localStorage
    localStorage.clear();
    
    // Устанавливаем флаг для запуска настройки
    localStorage.setItem('volmix_need_setup', 'true');
    
    console.log('localStorage очищен');
    console.log('volmix_need_setup =', localStorage.getItem('volmix_need_setup'));
    
    // Закрываем модальное окно
    closeResetModal();
    
    // Показываем сообщение
    showToast('Сброс выполнен. Перезагрузка...');
    
    // Эффект выключения
    var container = document.querySelector('.phone-container');
    if (container) {
        container.style.transform = 'scale(0.95)';
        container.style.opacity = '0';
        container.style.transition = 'all 0.5s ease';
    }
    
    // Перезагрузка через загрузочный экран
    setTimeout(function() {
        window.location.href = '../../assets/Load/Load.html';
    }, 1000);
}

function showToast(message) {
    var existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();
    
    var toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.style.cssText = 'position:fixed;bottom:100px;left:50%;transform:translateX(-50%);background:rgba(108,92,231,0.9);color:white;padding:10px 20px;border-radius:25px;font-size:0.85rem;z-index:1000;animation:fadeIn 0.3s ease;white-space:nowrap;';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(function() {
        toast.remove();
    }, 2000);
}

function goBack() {
    window.location.href = '../Style_Mistora/Menu.html';
}

// Добавляем стили для анимации
var style = document.createElement('style');
style.textContent = '@keyframes fadeIn{from{opacity:0;transform:translateX(-50%) translateY(10px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}';
document.head.appendChild(style);

console.log('Настройки Volmix S03 загружены');
console.log('MiStoraOS 10.0');