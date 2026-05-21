var shiftActive = false;

function typeKey(char) {
    try {
        if (window.parent && window.parent !== window) {
            window.parent.postMessage({
                type: 'keyboard_input',
                key: shiftActive ? char.toUpperCase() : char,
                action: 'type'
            }, '*');
        }
    } catch(e) {
        console.log('Key:', char);
    }
}

function deleteKey() {
    try {
        if (window.parent && window.parent !== window) {
            window.parent.postMessage({
                type: 'keyboard_input',
                action: 'delete'
            }, '*');
        }
    } catch(e) {}
}

function toggleShift() {
    shiftActive = !shiftActive;
    var shiftKey = document.querySelector('.key-wide');
    if (shiftKey) {
        if (shiftActive) {
            shiftKey.style.background = 'rgba(108, 92, 231, 0.5)';
            shiftKey.style.color = 'white';
        } else {
            shiftKey.style.background = 'rgba(255, 255, 255, 0.05)';
            shiftKey.style.color = 'white';
        }
    }
}

function switchToSymbols() {
    document.getElementById('keysSection').style.display = 'none';
    document.getElementById('symbolsSection').style.display = 'flex';
    document.getElementById('suggestionsRow').style.display = 'none';
}

function switchToLetters() {
    document.getElementById('keysSection').style.display = 'flex';
    document.getElementById('symbolsSection').style.display = 'none';
    document.getElementById('suggestionsRow').style.display = 'flex';
}

function selectSuggestion(el) {
    var word = el.textContent + ' ';
    try {
        if (window.parent && window.parent !== window) {
            window.parent.postMessage({
                type: 'keyboard_input',
                key: word,
                action: 'suggestion'
            }, '*');
        }
    } catch(e) {}
}

document.addEventListener('click', function(e) {
    var key = e.target.closest('.key');
    if (key) {
        key.classList.add('pressed');
        setTimeout(function() { key.classList.remove('pressed'); }, 100);
    }
});

window.addEventListener('message', function(e) {
    if (e.data && e.data.type === 'keyboard_control') {
        if (e.data.action === 'show') {
            document.querySelector('.keyboard-container').style.display = 'block';
        }
        if (e.data.action === 'hide') {
            document.querySelector('.keyboard-container').style.display = 'none';
        }
    }
});

console.log('Клавиатура Volmix загружена');