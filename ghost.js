import { size, canMove } from './map.js';

export let ghost = {
    x: 9 * size,
    y: 7 * size,
    dir: 'up',
    speed: 2
};

export function resetGhost() {
    ghost.x = 9 * size;
    ghost.y = 7 * size;
    ghost.dir = 'up';
}

export function drawGhost(ctx) {
    ctx.fillStyle = '#ff0000';
    ctx.beginPath();
    ctx.arc(ghost.x + size/2, ghost.y + size/2 - 2, size/2 - 2, Math.PI, 0, false);
    ctx.lineTo(ghost.x + size - 2, ghost.y + size - 2);
    ctx.lineTo(ghost.x + 2, ghost.y + size - 2);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ghost.x + 7, ghost.y + 7, 3, 0, Math.PI * 2);
    ctx.arc(ghost.x + 13, ghost.y + 7, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0000ff';
    ctx.beginPath();
    ctx.arc(ghost.x + 7, ghost.y + 7, 1.5, 0, Math.PI * 2);
    ctx.arc(ghost.x + 13, ghost.y + 7, 1.5, 0, Math.PI * 2);
    ctx.fill();
}

export function moveGhost() {
    if (ghost.x % size === 0 && ghost.y % size === 0) {
        let gridX = ghost.x / size;
        let gridY = ghost.y / size;

        let directions = ['left', 'right', 'up', 'down'];
        let validDirections = [];

        for (let d of directions) {
            if ((d === 'left' && ghost.dir === 'right') ||
                (d === 'right' && ghost.dir === 'left') ||
                (d === 'up' && ghost.dir === 'down') ||
                (d === 'down' && ghost.dir === 'up')) {
                continue;
            }
            if (canMove(gridX, gridY, d)) {
                validDirections.push(d);
            }
        }

        if (validDirections.length === 0) {
            if (ghost.dir === 'left') ghost.dir = 'right';
            else if (ghost.dir === 'right') ghost.dir = 'left';
            else if (ghost.dir === 'up') ghost.dir = 'down';
            else if (ghost.dir === 'down') ghost.dir = 'up';
        } else {
            let randomIndex = Math.floor(Math.random() * validDirections.length);
            ghost.dir = validDirections[randomIndex];
        }
    }

    if (ghost.dir === 'left') ghost.x -= ghost.speed;
    if (ghost.dir === 'right') ghost.x += ghost.speed;
    if (ghost.dir === 'up') ghost.y -= ghost.speed;
    if (ghost.dir === 'down') ghost.y += ghost.speed;
}
