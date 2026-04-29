const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');

const size = 20;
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

let pacman = { x: 1 * size, y: 1 * size, dir: 'right', nextDir: 'right', speed: 2 };


function drawMap() {
    for (let row = 0; row < map.length; row++) {
        for (let col = 0; col < map[row].length; col++) {
            if (map[row][col] === 1) {
                ctx.fillStyle = '#1a1a40'; 
                ctx.fillRect(col * size, row * size, size, size);
            } else if (map[row][col] === 0) {
                ctx.fillStyle = '#ffb8ae'; 
                ctx.beginPath();
                ctx.arc(col * size + size/2, row * size + size/2, 2, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }
}

function drawPacman() {
    ctx.fillStyle = '#f7ff00';
    ctx.beginPath();
  
    ctx.arc(pacman.x + size/2, pacman.y + size/2, size/2 - 2, 0.2 * Math.PI, 1.8 * Math.PI);
    ctx.lineTo(pacman.x + size/2, pacman.y + size/2);
    ctx.fill();
}


function canMove(gridX, gridY, direction) {
    let nextX = gridX;
    let nextY = gridY;

    if (direction === 'left') nextX--;
    if (direction === 'right') nextX++;
    if (direction === 'up') nextY--;
    if (direction === 'down') nextY++;

    return map[nextY][nextX] !== 1;
}


function movePacman() {
   
    if (pacman.x % size === 0 && pacman.y % size === 0) {
        let gridX = pacman.x / size;
        let gridY = pacman.y / size;

        
        if (canMove(gridX, gridY, pacman.nextDir)) {
            pacman.dir = pacman.nextDir;
        }

       
        if (!canMove(gridX, gridY, pacman.dir)) {
            return; 
        }
    }

   
    if (pacman.dir === 'left') pacman.x -= pacman.speed;
    if (pacman.dir === 'right') pacman.x += pacman.speed;
    if (pacman.dir === 'up') pacman.y -= pacman.speed;
    if (pacman.dir === 'down') pacman.y += pacman.speed;


    let centerGridX = Math.floor((pacman.x + size / 2) / size);
    let centerGridY = Math.floor((pacman.y + size / 2) / size);

    if (map[centerGridY][centerGridX] === 0) {
        map[centerGridY][centerGridX] = null;
        score += 10;
        scoreElement.innerText = score;
    }
}


window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') pacman.nextDir = 'left';
    if (e.key === 'ArrowRight') pacman.nextDir = 'right';
    if (e.key === 'ArrowUp') pacman.nextDir = 'up';
    if (e.key === 'ArrowDown') pacman.nextDir = 'down';
});

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawMap();
    movePacman();
    drawPacman();
    
    
    requestAnimationFrame(gameLoop);
}


requestAnimationFrame(gameLoop);