/**
 * Pathfinding Engine - Handles grid visualization and node interaction
 */
export class PathfindingEngine {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.rows = 0;
        this.cols = 0;
        this.grid = [];
        this.cellSize = 0;
        this.startNode = null;
        this.endNode = null;
    }

    initGrid(rows, cols) {
        this.rows = rows;
        this.cols = cols;
        this.grid = Array.from({ length: rows }, (_, r) =>
            Array.from({ length: cols }, (_, c) => ({
                r, c, type: 'empty', weight: 1, visited: false, isPath: false
            }))
        );
        this.startNode = { r: Math.floor(rows / 2), c: Math.floor(cols * 0.2) };
        this.endNode = { r: Math.floor(rows / 2), c: Math.floor(cols * 0.8) };
        this.grid[this.startNode.r][this.startNode.c].type = 'start';
        this.grid[this.endNode.r][this.endNode.c].type = 'end';
        this.calculateCellSize();
        this.render();
    }

    calculateCellSize() {
        const { width, height } = this.canvas;
        this.cellSize = Math.min(width / this.cols, height / this.rows);
    }

    setNode(r, c, type) {
        if (this.grid[r][c].type === 'start' || this.grid[r][c].type === 'end') return;
        this.grid[r][c].type = type;
        this.render();
    }

    render() {
        const { width, height } = this.canvas;
        this.ctx.clearRect(0, 0, width, height);

        const offsetX = (width - this.cols * this.cellSize) / 2;
        const offsetY = (height - this.rows * this.cellSize) / 2;

        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                const node = this.grid[r][c];
                const x = offsetX + c * this.cellSize;
                const y = offsetY + r * this.cellSize;

                // Node Color
                let color = 'transparent';
                if (node.type === 'start') color = 'var(--success)';
                else if (node.type === 'end') color = 'var(--error)';
                else if (node.type === 'wall') color = '#2a2a35';
                else if (node.isPath) color = 'var(--warning)';
                else if (node.visited) color = 'rgba(0, 255, 204, 0.2)'; // Cyber Mint transparent

                // Draw cell border
                this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
                this.ctx.lineWidth = 1;
                this.ctx.strokeRect(x, y, this.cellSize, this.cellSize);

                if (color !== 'transparent') {
                    this.ctx.fillStyle = color;
                    this.ctx.shadowBlur = node.isPath || node.type === 'start' || node.type === 'end' ? 10 : 0;
                    this.ctx.shadowColor = color;

                    this.ctx.beginPath();
                    this.ctx.roundRect(x + 1, y + 1, this.cellSize - 2, this.cellSize - 2, 4);
                    this.ctx.fill();

                    this.ctx.shadowBlur = 0;
                }
            }
        }
    }

    getNodeAt(x, y) {
        const { width, height } = this.canvas;
        const offsetX = (width - this.cols * this.cellSize) / 2;
        const offsetY = (height - this.rows * this.cellSize) / 2;

        const c = Math.floor((x - offsetX) / this.cellSize);
        const r = Math.floor((y - offsetY) / this.cellSize);

        if (r >= 0 && r < this.rows && c >= 0 && c < this.cols) {
            return { r, c };
        }
        return null;
    }
}
