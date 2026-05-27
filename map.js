export const size = 20;

export const map = [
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

export function drawMap(ctx) {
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

export function canMove(gridX, gridY, direction) { 
    let nextX = gridX;
    let nextY = gridY;

    if (direction === 'left') nextX--;
    if (direction === 'right') nextX++;
    if (direction === 'up') nextY--;
    if (direction === 'down') nextY++;

    if (nextY < 0 || nextY >= map.length || nextX < 0 || nextX >= map[0].length) {
        return false;
    }

    return map[nextY][nextX] !== 1;
}
