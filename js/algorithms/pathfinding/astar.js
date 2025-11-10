/**
 * A* Pathfinding implementation with step tracking
 */
export async function* aStar(grid, start, end) {
    const rows = grid.length;
    const cols = grid[0].length;

    const openSet = [grid[start.r][start.c]];
    const closedSet = new Set();

    const cameFrom = new Map();
    const gScore = new Map();
    const fScore = new Map();

    const nodeKey = (n) => `${n.r},${n.c}`;

    gScore.set(nodeKey(grid[start.r][start.c]), 0);
    fScore.set(nodeKey(grid[start.r][start.c]), heuristic(start, end));

    while (openSet.length > 0) {
        // Get node with lowest fScore
        openSet.sort((a, b) => fScore.get(nodeKey(a)) - fScore.get(nodeKey(b)));
        const current = openSet.shift();

        if (current.r === end.r && current.c === end.c) {
            // Reconstruct path
            let temp = current;
            const path = [];
            while (cameFrom.has(nodeKey(temp))) {
                path.push(temp);
                temp = cameFrom.get(nodeKey(temp));
                yield { type: 'path', node: temp, path: [...path], message: 'Reconstructing path' };
            }
            return;
        }

        closedSet.add(nodeKey(current));
        yield { type: 'visit', node: current, message: `Visiting node (${current.r}, ${current.c})` };

        const neighbors = getNeighbors(grid, current);
        for (const neighbor of neighbors) {
            if (neighbor.type === 'wall' || closedSet.has(nodeKey(neighbor))) continue;

            const tentativeGScore = gScore.get(nodeKey(current)) + 1;

            if (!openSet.includes(neighbor)) {
                openSet.push(neighbor);
            } else if (tentativeGScore >= gScore.get(nodeKey(neighbor))) {
                continue;
            }

            cameFrom.set(nodeKey(neighbor), current);
            gScore.set(nodeKey(neighbor), tentativeGScore);
            fScore.set(nodeKey(neighbor), tentativeGScore + heuristic(neighbor, end));
        }
    }

    yield { type: 'error', message: 'No path found' };
}

function heuristic(a, b) {
    return Math.abs(a.r - b.r) + Math.abs(a.c - b.c);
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
