/**
 * Sorting Engine - Handles array visualization and animation
 */
export class SortingEngine {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.array = [];
        this.highlights = new Map(); // index -> color
    }

    setArray(array) {
        this.array = [...array];
        this.highlights.clear();
        this.render();
    }

    highlight(index, color) {
        this.highlights.set(index, color);
    }

    clearHighlights() {
        this.highlights.clear();
    }

    render() {
        const { width, height } = this.canvas;
        this.ctx.clearRect(0, 0, width, height);

        const n = this.array.length;
        const spacing = 2;
        const barWidth = (width - (n + 1) * spacing) / n;
        const maxVal = Math.max(...this.array);

        this.array.forEach((val, i) => {
            const barHeight = (val / maxVal) * (height * 0.8);
            const x = spacing + i * (barWidth + spacing);
            const y = height - barHeight;

            // Determine color
            let color = 'var(--secondary-accent)'; // Cyber Mint
            if (this.highlights.has(i)) {
                color = this.highlights.get(i);
            }

            // Draw bar with rounded top
            this.ctx.fillStyle = color;
            this.ctx.shadowBlur = 10;
            this.ctx.shadowColor = color + '66';

            this.ctx.beginPath();
            this.ctx.roundRect(x, y, barWidth, barHeight, [4, 4, 0, 0]);
            this.ctx.fill();

            this.ctx.shadowBlur = 0;
        });
    }
}
