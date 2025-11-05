/**
 * Playback Controller - Manages the animation state and timing
 */
export class PlaybackController {
    constructor(engine, algorithmGenerator) {
        this.engine = engine;
        this.generator = algorithmGenerator;
        this.isPlaying = false;
        this.speed = 50; // 1 (slow) to 100 (fast)
        this.timer = null;
        this.currentStep = null;
    }

    setSpeed(speed) {
        this.speed = speed;
        if (this.isPlaying) {
            this.pause();
            this.play();
        }
    }

    async play() {
        if (this.isPlaying) return;
        this.isPlaying = true;

        const step = async () => {
            if (!this.isPlaying) return;

            const result = await this.generator.next();
            if (result.done) {
                this.isPlaying = false;
                this.onComplete?.();
                return;
            }

            this.processStep(result.value);

            const delay = Math.max(5, 1000 - (this.speed * 10));
            this.timer = setTimeout(step, delay);
        };

        step();
    }

    pause() {
        this.isPlaying = false;
        if (this.timer) clearTimeout(this.timer);
    }

    async stepForward() {
        if (this.isPlaying) this.pause();
        const result = await this.generator.next();
        if (!result.done) {
            this.processStep(result.value);
        }
    }

    processStep(step) {
        if (step.array) {
            this.engine.setArray(step.array);
        }

        if (this.engine.constructor.name === 'SortingEngine') {
            this.engine.clearHighlights();
            if (step.indices) {
                const color = step.type === 'swap' ? '#ef4444' : (step.color || '#10b981');
                step.indices.forEach(idx => this.engine.highlight(idx, color));
            }
        } else if (this.engine.constructor.name === 'PathfindingEngine') {
            if (step.type === 'visit') {
                step.node.visited = true;
            } else if (step.type === 'path') {
                step.node.isPath = true;
            }
        }

        this.engine.render();
        this.onStep?.(step);
    }
}
