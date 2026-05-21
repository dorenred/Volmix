const setupState = {
    currentStep: 1,
    totalSteps: 5,
    language: 'ru',
    wifi: 'Volmix_Network',
    account: null
};

function initSetup() {
    updateUI();
    console.log('✅ StepTup загружен');
    console.log('📱 Volmix S03 • Начальная настройка');
}

function updateUI() {
    const progress = (setupState.currentStep / setupState.totalSteps) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('currentStepNum').textContent = setupState.currentStep;
    document.getElementById('totalStepsNum').textContent = setupState.totalSteps;
    
    const dots = document.querySelectorAll('.dots-indicator .dot');
    dots.forEach((dot, i) => {
        dot.classList.remove('active', 'done');
        if (i + 1 === setupState.currentStep) dot.classList.add('active');
        if (i + 1 < setupState.currentStep) dot.classList.add('done');
    });
    
    const btnBack = document.getElementById('btnBack');
    const btnNext = document.getElementById('btnNext');
    
    btnBack.disabled = setupState.currentStep === 1;
    btnBack.style.opacity = setupState.currentStep === 1 ? '0.3' : '1';
    
    if (setupState.currentStep === setupState.totalSteps) {
        btnNext.textContent = '✓ Готово';
        btnNext.onclick = finishSetup;
    } else {
        btnNext.textContent = 'Далее';
        btnNext.onclick = nextStep;
    }
}

function nextStep() {
    if (setupState.currentStep >= setupState.totalSteps) {
        finishSetup();
        return;
    }
    
    const currentEl = document.getElementById(`step${setupState.currentStep}`);
    currentEl.classList.remove('active');
    currentEl.classList.add('exit-left');
    
    setupState.currentStep++;
    
    setTimeout(() => {
        const nextEl = document.getElementById(`step${setupState.currentStep}`);
        nextEl.classList.add('active');
        nextEl.classList.remove('exit-left');
        updateUI();
    }, 50);
}

function prevStep() {
    if (setupState.currentStep <= 1) return;
    
    const currentEl = document.getElementById(`step${setupState.currentStep}`);
    currentEl.classList.remove('active');
    
    setupState.currentStep--;
    
    setTimeout(() => {
        const prevEl = document.getElementById(`step${setupState.currentStep}`);
        prevEl.classList.add('active');
        prevEl.classList.remove('exit-left');
        updateUI();
    }, 50);
}

function selectLanguage(lang) {
    setupState.language = lang;
    document.getElementById('summaryLanguage').textContent = 
        lang === 'ru' ? 'Русский' : lang === 'en' ? 'English' : 'Deutsch';
    
    document.querySelectorAll('.option-card').forEach(card => {
        card.classList.remove('selected');
    });
    event.target.closest('.option-card').classList.add('selected');
}

function selectWifi(network) {
    setupState.wifi = network;
    document.getElementById('summaryWifi').textContent = network;
    
    document.querySelectorAll('.option-card').forEach(card => {
        card.classList.remove('connected');
    });
    event.target.closest('.option-card').classList.add('connected');
}

function skipWifi() {
    setupState.wifi = 'Пропущено';
    document.getElementById('summaryWifi').textContent = 'Пропущено';
}

function login() {
    const email = document.getElementById('emailInput').value.trim();
    const password = document.getElementById('passwordInput').value.trim();
    
    if (!email || !password) {
        showToast('Заполните все поля');
        return;
    }
    
    if (!email.includes('@')) {
        showToast('Введите корректный email');
        return;
    }
    
    setupState.account = email;
    document.getElementById('summaryAccount').textContent = email;
    showToast('✓ Вход выполнен');
}

function createAccount() {
    showToast('Создание аккаунта...');
}

function skipLogin() {
    setupState.account = null;
    document.getElementById('summaryAccount').textContent = 'Пропущен';
    showToast('Вход пропущен');
}

function finishSetup() {
    // Сохраняем настройки
    localStorage.setItem('volmix_setup_completed', 'true');
    localStorage.setItem('volmix_language', setupState.language);
    localStorage.setItem('volmix_wifi', setupState.wifi);
    if (setupState.account) {
        localStorage.setItem('volmix_account', setupState.account);
    }
    // Убираем флаг необходимости настройки
    localStorage.removeItem('volmix_need_setup');
    
    console.log('✅ Настройка завершена');
    console.log('setup_completed:', localStorage.getItem('volmix_setup_completed'));
    console.log('need_setup:', localStorage.getItem('volmix_need_setup'));
    
    const container = document.querySelector('.phone-container');
    container.style.transform = 'scale(1.05)';
    container.style.opacity = '0';
    container.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    
    setTimeout(() => {
        window.location.href = '../Style_Mistora/Menu.html';
    }, 500);
}

function showToast(message) {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();
    
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.style.cssText = `
        position: fixed;
        bottom: 120px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(108, 92, 231, 0.95);
        color: white;
        padding: 12px 24px;
        border-radius: 30px;
        font-size: 0.85rem;
        font-weight: 500;
        z-index: 1000;
        animation: toastIn 0.3s ease;
        box-shadow: 0 10px 30px rgba(108, 92, 231, 0.4);
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'toastOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes toastIn {
        from { opacity: 0; transform: translateX(-50%) translateY(20px); }
        to { opacity: 1; transform: translateX(-50%) translateY(0); }
    }
    @keyframes toastOut {
        from { opacity: 1; transform: translateX(-50%) translateY(0); }
        to { opacity: 0; transform: translateX(-50%) translateY(-20px); }
    }
`;
document.head.appendChild(style);

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'Enter') {
        e.preventDefault();
        setupState.currentStep === setupState.totalSteps ? finishSetup() : nextStep();
    }
    if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevStep();
    }
});

let touchX = 0;
document.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
document.addEventListener('touchend', (e) => {
    const diff = touchX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 60) {
        diff > 0 ? nextStep() : prevStep();
    }
});

document.addEventListener('DOMContentLoaded', initSetup);