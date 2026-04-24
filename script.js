const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');

const size = 20; // Dimensione di ogni blocco
const map = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],
    [1,0,1,1,0,1,1,1,0,1,0,1,1,1,0,1,1,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,1,1,0,1,0,1,1,1,1,1,0,1,0,1,1,0,1],
    [1,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,1],
    [1,1,1,1,0,1,1,1,0,1,0,1,1,1,0,1,1,1,1],
    [1,1,1,1,0,1,0,0,0,0,0,0,0,1,0,1,1,1,1],
    [1,0,0,0,0,0,0,1,1,0,1,1,0,0,0,0,0,0,1],
    [1,1,1,1,0,1,0,1,0,0,0,1,0,1,0,1,1,1,1],
    [1,1,1,1,0,1,0,1,1,1,1,1,0,1,0,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

canvas.width = map[0].length * size;
canvas.height = map.length * size;

let score = 0;
let pacman = { x: 1, y: 1, dir: 'right', nextDir: 'right' };

// Disegna la mappa
function drawMap() {
    for (let row = 0; row < map.length; row++) {
        for (let col = 0; col < map[row].length; col++) {
            if (map[row][col] === 1) {
                ctx.fillStyle = '#1a1a40'; // Colore muri moderno
                ctx.fillRect(col * size, row * size, size, size);
            } else if (map[row][col] === 0) {
                ctx.fillStyle = '#ffb8ae'; // Pallini
                ctx.beginPath();
                ctx.arc(col * size + size/2, row * size + size/2, 2, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }
}

// Disegna Pac-Man
function drawPacman() {
    ctx.fillStyle = '#f7ff00';
    ctx.beginPath();
    ctx.arc(pacman.x * size + size/2, pacman.y * size + size/2, size/2 - 2, 0.2 * Math.PI, 1.8 * Math.PI);
    ctx.lineTo(pacman.x * size + size/2, pacman.y * size + size/2);
    ctx.fill();
}

// Logica di movimento
function movePacman() {
    let nextX = pacman.x;
    let nextY = pacman.y;

    if (pacman.dir === 'left') nextX--;
    if (pacman.dir === 'right') nextX++;
    if (pacman.dir === 'up') nextY--;
    if (pacman.dir === 'down') nextY++;

    if (map[nextY][nextX] !== 1) {
        pacman.x = nextX;
        pacman.y = nextY;
        if (map[nextY][nextX] === 0) {
            map[nextY][nextX] = null; // Mangia il pallino
            score += 10;
            scoreElement.innerText = score;
        }
    }
}

// Input tastiera
window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') pacman.dir = 'left';
    if (e.key === 'ArrowRight') pacman.dir = 'right';
    if (e.key === 'ArrowUp') pacman.dir = 'up';
    if (e.key === 'ArrowDown') pacman.dir = 'down';
});

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawMap();
    movePacman();
    drawPacman();
}

// Velocità del gioco (150ms)
setInterval(gameLoop, 150);