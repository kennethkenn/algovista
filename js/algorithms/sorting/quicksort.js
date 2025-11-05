/**
 * QuickSort implementation with animation step tracking
 */
export async function* quickSort(array) {
    const steps = [];
    const arr = [...array];

    async function* partition(low, high) {
        const pivot = arr[high];
        yield { type: 'highlight', indices: [high], color: '#f59e0b', message: 'Pivot selected' };

        let i = low - 1;
        for (let j = low; j < high; j++) {
            yield { type: 'compare', indices: [j, high], message: `Comparing ${arr[j]} with pivot ${pivot}` };
            if (arr[j] < pivot) {
                i++;
                [arr[i], arr[j]] = [arr[j], arr[i]];
                yield { type: 'swap', indices: [i, j], array: [...arr], message: 'Element smaller than pivot, swapping' };
            }
        }
        [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
        yield { type: 'swap', indices: [i + 1, high], array: [...arr], message: 'Moving pivot to final position' };
        return i + 1;
    }

    async function* sort(low, high) {
        if (low < high) {
            const pi = yield* partition(low, high);
            yield* sort(low, pi - 1);
            yield* sort(pi + 1, high);
        }
    }

    yield* sort(0, arr.length - 1);
}
