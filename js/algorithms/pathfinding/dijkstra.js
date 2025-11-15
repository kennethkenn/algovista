/**
 * Dijkstra Pathfinding implementation with step tracking
 */
export async function* dijkstra(grid, start, end) {
    const rows = grid.length;
    const cols = grid[0].length;

    const unvisited = [];
    const dist = new Map();
    const prev = new Map();

    const nodeKey = (n) => `${n.r},${n.c}`;

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const node = grid[r][c];
            dist.set(nodeKey(node), Infinity);
            unvisited.push(node);
        }
    }

    dist.set(nodeKey(grid[start.r][start.c]), 0);

    while (unvisited.length > 0) {
        // Sort by distance
        unvisited.sort((a, b) => dist.get(nodeKey(a)) - dist.get(nodeKey(b)));
        const closest = unvisited.shift();

        if (closest.type === 'wall') continue;
        if (dist.get(nodeKey(closest)) === Infinity) break;

        yield { type: 'visit', node: closest, message: `Dijkstra: Visiting node (${closest.r}, ${closest.c})` };

        if (closest.r === end.r && closest.c === end.c) {
            let temp = closest;
            const path = [];
            while (prev.has(nodeKey(temp))) {
                path.push(temp);
                temp = prev.get(nodeKey(temp));
                yield { type: 'path', node: temp, path: [...path], message: 'Reconstructing shortcut' };
            }
            return;
        }

        const neighbors = getNeighbors(grid, closest);
        for (const neighbor of neighbors) {
            const alt = dist.get(nodeKey(closest)) + neighbor.weight;
            if (alt < dist.get(nodeKey(neighbor))) {
                dist.set(nodeKey(neighbor), alt);
                prev.set(nodeKey(neighbor), closest);
            }
        }
    }
}

function getNeighbors(grid, node) {
    const { r, c } = node;
    const neighbors = [];
    if (r > 0) neighbors.push(grid[r - 1][c]);
    if (r < grid.length - 1) neighbors.push(grid[r + 1][c]);
    if (c > 0) neighbors.push(grid[r][c - 1]);
    if (c < grid[0].length - 1) neighbors.push(grid[r][c + 1]);
    return neighbors;
}
