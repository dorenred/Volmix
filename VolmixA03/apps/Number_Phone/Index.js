// База данных контактов
let contacts = JSON.parse(localStorage.getItem('volmix_contacts')) || [
    {
        id: 1,
        name: 'Мама',
        phone: '+7 (999) 123-45-67',
        email: 'mom@mail.ru',
        favorite: true,
        avatar: '👩'
    },
    {
        id: 2,
        name: 'Папа',
        phone: '+7 (999) 234-56-78',
        email: 'dad@mail.ru',
        favorite: true,
        avatar: '👨'
    },
    {
        id: 3,
        name: 'Александр',
        phone: '+7 (999) 345-67-89',
        email: 'alex@mail.ru',
        favorite: false,
        avatar: '👤'
    },
    {
        id: 4,
        name: 'Елена',
        phone: '+7 (999) 456-78-90',
        email: 'elena@mail.ru',
        favorite: true,
        avatar: '👩‍💼'
    },
    {
        id: 5,
        name: 'Сергей',
        phone: '+7 (999) 567-89-01',
        email: 'sergey@mail.ru',
        favorite: false,
        avatar: '👨‍💻'
    }
];

let selectedContactId = null;

// Сохранение контактов
function saveContacts() {
    localStorage.setItem('volmix_contacts', JSON.stringify(contacts));
}

// Отрисовка контактов
function renderContacts(filter = '') {
    const favoritesList = document.getElementById('favoritesList');
    const contactsList = document.getElementById('contactsList');

    // Избранные
    const favorites = contacts.filter(c => c.favorite && 
        (c.name.toLowerCase().includes(filter) || c.phone.includes(filter)));
    
    favoritesList.innerHTML = favorites.map(contact => `
        <div class="favorite-contact" onclick="showContactDetail(${contact.id})">
            <div class="fav-avatar">${contact.avatar}</div>
            <div class="fav-name">${contact.name}</div>
        </div>
    `).join('');

    // Показываем/скрываем секцию избранных
    document.getElementById('favoritesSection').style.display = 
        favorites.length > 0 ? 'block' : 'none';

    // Все контакты
    const allContacts = contacts.filter(c => 
        c.name.toLowerCase().includes(filter) || c.phone.includes(filter));
    
    contactsList.innerHTML = allContacts.map(contact => `
        <div class="contact-item" onclick="showContactDetail(${contact.id})">
            <div class="contact-avatar-small">${contact.avatar}</div>
            <div class="contact-info">
                <div class="contact-name">${contact.name} ${contact.favorite ? '⭐' : ''}</div>
                <div class="contact-phone">${contact.phone}</div>
            </div>
        </div>
    `).join('');
}

// Фильтрация контактов
function filterContacts() {
    const query = document.getElementById('searchContact').value.toLowerCase();
    renderContacts(query);
}

// Добавление контакта
function addContact() {
    document.getElementById('addContactModal').classList.add('show');
}

function closeModal() {
    document.getElementById('addContactModal').classList.remove('show');
    document.getElementById('contactName').value = '';
    document.getElementById('contactPhone').value = '';
    document.getElementById('contactEmail').value = '';
    document.getElementById('contactFavorite').checked = false;
}

function saveContact() {
    const name = document.getElementById('contactName').value;
    const phone = document.getElementById('contactPhone').value;
    const email = document.getElementById('contactEmail').value;
    const favorite = document.getElementById('contactFavorite').checked;

    if (!name || !phone) {
        alert('Имя и телефон обязательны!');
        return;
    }

    const newContact = {
        id: Date.now(),
        name,
        phone,
        email,
        favorite,
        avatar: '👤'
    };

    contacts.push(newContact);
    saveContacts();
    renderContacts();
    closeModal();
    showToast('Контакт добавлен!');
}

// Детали контакта
function showContactDetail(id) {
    selectedContactId = id;
    const contact = contacts.find(c => c.id === id);
    if (!contact) return;

    document.getElementById('detailName').textContent = contact.name;
    document.getElementById('detailAvatar').textContent = contact.avatar;
    document.getElementById('detailPhone').textContent = contact.phone;
    document.getElementById('detailEmail').textContent = contact.email || 'Не указан';
    
    document.getElementById('contactDetailModal').classList.add('show');
}

function closeDetailModal() {
    document.getElementById('contactDetailModal').classList.remove('show');
    selectedContactId = null;
}

function deleteContact() {
    if (!selectedContactId) return;
    
    if (confirm('Удалить этот контакт?')) {
        contacts = contacts.filter(c => c.id !== selectedContactId);
        saveContacts();
        renderContacts();
        closeDetailModal();
        showToast('Контакт удалён');
    }
}

function callContact() {
    const contact = contacts.find(c => c.id === selectedContactId);
    if (contact) {
        showToast(`Звонок на ${contact.phone}...`);
    }
}

function messageContact() {
    const contact = contacts.find(c => c.id === selectedContactId);
    if (contact) {
        showToast(`Сообщение для ${contact.name}...`);
    }
}

// Toast уведомления
function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(108, 92, 231, 0.9);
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
    renderContacts();
});