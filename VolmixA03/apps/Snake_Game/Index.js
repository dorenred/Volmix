// Игровые переменные
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let gameState = {
    running: false,
    paused: false,
    score: 0,
    highScore: parseInt(localStorage.getItem('volmix_snake_highscore') || '0'),
    snake: [],
    direction: 'right',
    nextDirection: 'right',
    food: {},
    speed: 100,
    gameLoop: null,
    gridSize: 20
};

// Инициализация canvas
function initCanvas() {
    const gameArea = document.querySelector('.game-area');
    canvas.width = gameArea.clientWidth;
    canvas.height = gameArea.clientHeight;
    
    gameState.gridSize = Math.floor(Math.min(canvas.width, canvas.height) / 20);
}

// Начало игры
function startGame() {
    document.getElementById('startScreen').style.display = 'none';
    document.getElementById('gameOverScreen').style.display = 'none';
    document.getElementById('pauseScreen').style.display = 'none';
    
    initCanvas();
    
    // Начальная позиция змейки
    const startX = Math.floor(canvas.width / 2 / gameState.gridSize) * gameState.gridSize;
    const startY = Math.floor(canvas.height / 2 / gameState.gridSize) * gameState.gridSize;
    
    gameState.snake = [
        { x: startX, y: startY },
        { x: startX - gameState.gridSize, y: startY },
        { x: startX - gameState.gridSize * 2, y: startY }
    ];
    
    gameState.direction = 'right';
    gameState.nextDirection = 'right';
    gameState.score = 0;
    gameState.running = true;
    gameState.paused = false;
    gameState.speed = 100;
    
    updateScore();
    generateFood();
    
    if (gameState.gameLoop) clearInterval(gameState.gameLoop);
    gameState.gameLoop = setInterval(gameTick, gameState.speed);
}

// Игровой тик
function gameTick() {
    if (!gameState.running || gameState.paused) return;
    
    gameState.direction = gameState.nextDirection;
    
    // Движение головы
    const head = { ...gameState.snake[0] };
    
    switch(gameState.direction) {
        case 'up': head.y -= gameState.gridSize; break;
        case 'down': head.y += gameState.gridSize; break;
        case 'left': head.x -= gameState.gridSize; break;
        case 'right': head.x += gameState.gridSize; break;
    }
    
    // Проверка столкновений со стенами
    if (head.x < 0 || head.x >= canvas.width || 
        head.y < 0 || head.y >= canvas.height) {
        gameOver();
        return;
    }
    
    // Проверка столкновения с собой
    if (gameState.snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        gameOver();
        return;
    }
    
    // Добавляем голову
    gameState.snake.unshift(head);
    
    // Проверка на поедание еды
    if (head.x === gameState.food.x && head.y === gameState.food.y) {
        gameState.score += 10;
        updateScore();
        generateFood();
        
        // Ускорение игры
        if (gameState.score % 50 === 0 && gameState.speed > 50) {
            gameState.speed -= 5;
            clearInterval(gameState.gameLoop);
            gameState.gameLoop = setInterval(gameTick, gameState.speed);
        }
    } else {
        // Убираем хвост
        gameState.snake.pop();
    }
    
    drawGame();
}

// Отрисовка игры
function drawGame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Фон
    ctx.fillStyle = '#0a0a14';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Сетка
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 0.5;
    for (let x = 0; x < canvas.width; x += gameState.gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += gameState.gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }
    
    // Еда
    ctx.fillStyle = '#FF6B6B';
    ctx.shadowColor = '#FF6B6B';
    ctx.shadowBlur = 15;
    ctx.beginPath();
    ctx.arc(
        gameState.food.x + gameState.gridSize / 2,
        gameState.food.y + gameState.gridSize / 2,
        gameState.gridSize / 2 - 2,
        0,
        Math.PI * 2
    );
    ctx.fill();
    ctx.shadowBlur = 0;
    
    // Змейка
    gameState.snake.forEach((segment, index) => {
        if (index === 0) {
            // Голова
            ctx.fillStyle = '#6C5CE7';
            ctx.shadowColor = '#6C5CE7';
            ctx.shadowBlur = 10;
        } else {
            // Тело
            const gradient = ctx.createLinearGradient(
                segment.x, segment.y,
                segment.x + gameState.gridSize, segment.y + gameState.gridSize
            );
            gradient.addColorStop(0, '#6C5CE7');
            gradient.addColorStop(1, '#a29bfe');
            ctx.fillStyle = gradient;
            ctx.shadowBlur = 0;
        }
        
        ctx.fillRect(
            segment.x + 1,
            segment.y + 1,
            gameState.gridSize - 2,
            gameState.gridSize - 2
        );
    });
    ctx.shadowBlur = 0;
}

// Генерация еды
function generateFood() {
    const maxX = Math.floor(canvas.width / gameState.gridSize);
    const maxY = Math.floor(canvas.height / gameState.gridSize);
    
    let foodX, foodY;
    let validPosition = false;
    
    while (!validPosition) {
        foodX = Math.floor(Math.random() * maxX) * gameState.gridSize;
        foodY = Math.floor(Math.random() * maxY) * gameState.gridSize;
        
        validPosition = !gameState.snake.some(
            segment => segment.x === foodX && segment.y === foodY
        );
    }
    
    gameState.food = { x: foodX, y: foodY };
}

// Изменение направления
function changeDirection(direction) {
    if (!gameState.running) return;
    
    const opposites = {
        'up': 'down',
        'down': 'up',
        'left': 'right',
        'right': 'left'
    };
    
    if (opposites[direction] !== gameState.direction) {
        gameState.nextDirection = direction;
    }
}

// Пауза
function togglePause() {
    if (!gameState.running) return;
    
    gameState.paused = !gameState.paused;
    
    if (gameState.paused) {
        document.getElementById('pauseScreen').style.display = 'flex';
    } else {
        document.getElementById('pauseScreen').style.display = 'none';
    }
}

function resumeGame() {
    gameState.paused = false;
    document.getElementById('pauseScreen').style.display = 'none';
}

// Конец игры
function gameOver() {
    gameState.running = false;
    clearInterval(gameState.gameLoop);
    
    if (gameState.score > gameState.highScore) {
        gameState.highScore = gameState.score;
        localStorage.setItem('volmix_snake_highscore', gameState.highScore.toString());
    }
    
    document.getElementById('finalScore').textContent = gameState.score;
    document.getElementById('finalHighScore').textContent = gameState.highScore;
    document.getElementById('gameOverScreen').style.display = 'flex';
    
    updateHighScore();
}

// Перезапуск
function restartGame() {
    startGame();
}

// Обновление счёта
function updateScore() {
    document.getElementById('score').textContent = gameState.score;
    updateHighScore();
}

function updateHighScore() {
    document.getElementById('highScore').textContent = gameState.highScore;
}

// Навигация
function goBack() {
    if (gameState.running) {
        gameState.running = false;
        clearInterval(gameState.gameLoop);
    }
    window.location.href = '../Style_Mistora/Menu.html';
}

// ============ УПРАВЛЕНИЕ ============

// Клавиатура
document.addEventListener('keydown', function(e) {
    switch(e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
            e.preventDefault();
            changeDirection('up');
            break;
        case 'ArrowDown':
        case 's':
        case 'S':
            e.preventDefault();
            changeDirection('down');
            break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
            e.preventDefault();
            changeDirection('left');
            break;
        case 'ArrowRight':
        case 'd':
        case 'D':
            e.preventDefault();
            changeDirection('right');
            break;
        case ' ':
            e.preventDefault();
            if (gameState.running) {
                togglePause();
            } else {
                startGame();
            }
            break;
        case 'Escape':
            e.preventDefault();
            goBack();
            break;
    }
});

// Свайпы
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
}, { passive: true });

document.addEventListener('touchend', function(e) {
    if (!gameState.running) return;
    
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    
    const diffX = touchEndX - touchStartX;
    const diffY = touchEndY - touchStartY;
    
    if (Math.abs(diffX) > Math.abs(diffY)) {
        if (diffX > 30) changeDirection('right');
        else if (diffX < -30) changeDirection('left');
    } else {
        if (diffY > 30) changeDirection('down');
        else if (diffY < -30) changeDirection('up');
    }
});

// Инициализация
document.addEventListener('DOMContentLoaded', function() {
    initCanvas();
    updateHighScore();
    generateFood();
    drawGame();
    console.log('✅ Змейка загружена');
    console.log('🐍 Используйте стрелки или свайпы для управления');
});