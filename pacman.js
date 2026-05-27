import { size, map, canMove } from './map.js';

export let pacman = { 
    x: 1 * size, 
    y: 1 * size, 
    dir: 'right', 
    nextDir: 'right', 
    speed: 2,
    mouthAngle: 0.2, 
    mouthClosing: false 
};

export function resetPacman() {
    pacman.x = 1 * size;
    pacman.y = 1 * size;
    pacman.dir = 'right';
    pacman.nextDir = 'right';
}

function animateMouth() {
    if (pacman.mouthClosing) {
        pacman.mouthAngle -= 0.02;
        if (pacman.mouthAngle <= 0.01) pacman.mouthClosing = false;
    } else {
        pacman.mouthAngle += 0.02;
        if (pacman.mouthAngle >= 0.25) pacman.mouthClosing = true;
    }
}

export function drawPacman(ctx) {
    ctx.save();
    ctx.translate(pacman.x + size/2, pacman.y + size/2);
    
    if (pacman.dir === 'left') ctx.rotate(Math.PI);
    if (pacman.dir === 'up') ctx.rotate(-Math.PI / 2);
    if (pacman.dir === 'down') ctx.rotate(Math.PI / 2);

    ctx.fillStyle = '#f7ff00';
    ctx.beginPath();
    ctx.arc(0, 0, size/2 - 2, pacman.mouthAngle * Math.PI, (2 - pacman.mouthAngle) * Math.PI);
    ctx.lineTo(0, 0); 
    ctx.fill();
    ctx.restore();
}

export function movePacman(updateScoreUI) {
    let isMoving = true;

    if (pacman.x % size === 0 && pacman.y % size === 0) {
        let gridX = pacman.x / size; 
        let gridY = pacman.y / size; 

        if (canMove(gridX, gridY, pacman.nextDir)) {
            pacman.dir = pacman.nextDir;
        }

        if (!canMove(gridX, gridY, pacman.dir)) {
            isMoving = false;
        }
    }

    if (isMoving) {
        if (pacman.dir === 'left') pacman.x -= pacman.speed;
        if (pacman.dir === 'right') pacman.x += pacman.speed;
        if (pacman.dir === 'up') pacman.y -= pacman.speed;
        if (pacman.dir === 'down') pacman.y += pacman.speed;
        animateMouth();
    }

    let centerGridX = Math.floor((pacman.x + size / 2) / size);
    let centerGridY = Math.floor((pacman.y + size / 2) / size);

    if (map[centerGridY][centerGridX] === 0) {
        map[centerGridY][centerGridX] = null; 
        updateScoreUI(10); // Chiama la funzione passata dal main per aumentare il punteggio
    }
}

// Ascolta i tasti per cambiare direzione
window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') pacman.nextDir = 'left';
    if (e.key === 'ArrowRight') pacman.nextDir = 'right';
    if (e.key === 'ArrowUp') pacman.nextDir = 'up';
    if (e.key === 'ArrowDown') pacman.nextDir = 'down';
});
