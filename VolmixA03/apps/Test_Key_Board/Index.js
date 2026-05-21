var stats = {
    totalKeys: 0,
    lastKey: '-'
};

window.addEventListener('message', function(e) {
    if (!e.data || e.data.type !== 'keyboard_input') return;
    
    var textField = document.getElementById('textField');
    textField.focus();
    
    if (e.data.action === 'type') {
        if (e.data.key === '\u21B5') {
            document.execCommand('insertLineBreak', false, null);
        } else {
            document.execCommand('insertText', false, e.data.key);
        }
        stats.lastKey = e.data.key;
        stats.totalKeys++;
        updateStats();
        updateCharCount();
    }
    
    if (e.data.action === 'delete') {
        var selection = window.getSelection();
        if (selection.rangeCount > 0) {
            var range = selection.getRangeAt(0);
            if (range.collapsed) {
                if (range.startOffset > 0 || (range.startContainer.textContent && range.startContainer.textContent.length > 0)) {
                    range.setStart(range.startContainer, Math.max(0, range.startOffset - 1));
                    range.deleteContents();
                }
            } else {
                range.deleteContents();
            }
        }
        stats.lastKey = '\u232B';
        updateStats();
        updateCharCount();
    }
    
    if (e.data.action === 'suggestion') {
        document.execCommand('insertText', false, e.data.key);
        stats.lastKey = e.data.key.trim();
        updateStats();
        updateCharCount();
    }
});

function updateStats() {
    document.getElementById('lastKey').textContent = stats.lastKey;
    document.getElementById('totalKeys').textContent = stats.totalKeys;
}

function updateCharCount() {
    var text = document.getElementById('textField').innerText || '';
    document.getElementById('charCount').textContent = text.length;
}

function clearText() {
    if (confirm('Очистить весь текст?')) {
        document.getElementById('textField').innerHTML = '';
        updateCharCount();
    }
}

function copyText() {
    var text = document.getElementById('textField').innerText;
    if (!text.trim()) {
        showToast('Нет текста для копирования');
        return;
    }
    
    navigator.clipboard.writeText(text).then(function() {
        showToast('Текст скопирован');
    }).catch(function() {
        var textField = document.getElementById('textField');
        var range = document.createRange();
        range.selectNodeContents(textField);
        var selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        document.execCommand('copy');
        showToast('Текст скопирован');
    });
}

function pasteText() {
    navigator.clipboard.readText().then(function(text) {
        if (text) {
            document.execCommand('insertText', false, text);
            updateCharCount();
            showToast('Текст вставлен');
        } else {
            showToast('Буфер обмена пуст');
        }
    }).catch(function() {
        showToast('Разрешите доступ к буферу обмена');
    });
}

function showKeyboardInfo() {
    alert('Клавиатура Volmix v1.0\n\nРусская раскладка\nСимволы и цифры\nПодсказки слов\n\nVolmix S03\nMiStoraOS 10.0');
}

function showToast(message) {
    var existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();
    
    var toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.style.cssText = 'position:fixed;top:60px;left:50%;transform:translateX(-50%);background:rgba(108,92,231,0.95);color:white;padding:10px 20px;border-radius:25px;font-size:0.85rem;font-weight:500;z-index:1000;animation:toastIn 0.3s ease;box-shadow:0 10px 30px rgba(108,92,231,0.4);white-space:nowrap;';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(function() {
        toast.style.animation = 'toastOut 0.3s ease';
        setTimeout(function() { toast.remove(); }, 300);
    }, 2000);
}

function goBack() {
    window.location.href = '../Style_Mistora/Menu.html';
}

document.addEventListener('DOMContentLoaded', function() {
    var textField = document.getElementById('textField');
    setTimeout(function() { textField.focus(); }, 300);
    textField.addEventListener('input', updateCharCount);
    
    document.querySelector('.keyboard-wrapper').addEventListener('mousedown', function(e) {
        e.preventDefault();
        textField.focus();
    });
    
    updateCharCount();
    console.log('Тест клавиатуры загружен');
});

var style = document.createElement('style');
style.textContent = '@keyframes toastIn{from{opacity:0;transform:translateX(-50%) translateY(-20px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}@keyframes toastOut{from{opacity:1;transform:translateX(-50%) translateY(0)}to{opacity:0;transform:translateX(-50%) translateY(-20px)}}';
document.head.appendChild(style);