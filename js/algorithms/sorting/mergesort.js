/**
 * MergeSort implementation with animation step tracking
 */
export async function* mergeSort(array) {
    const arr = [...array];
    const n = arr.length;

    async function* merge(left, mid, right) {
        const leftArr = arr.slice(left, mid + 1);
        const rightArr = arr.slice(mid + 1, right + 1);

        let i = 0, j = 0, k = left;

        while (i < leftArr.length && j < rightArr.length) {
            yield { type: 'compare', indices: [left + i, mid + 1 + j], message: `Comparing ${leftArr[i]} and ${rightArr[j]}` };
            if (leftArr[i] <= rightArr[j]) {
                arr[k] = leftArr[i];
                i++;
            } else {
                arr[k] = rightArr[j];
                j++;
            }
            yield { type: 'swap', indices: [k], array: [...arr], message: 'Merging elements back' };
            k++;
        }

        while (i < leftArr.length) {
            arr[k] = leftArr[i];
            yield { type: 'swap', indices: [k], array: [...arr], message: 'Flushing remaining left elements' };
            i++;
            k++;
        }

        while (j < rightArr.length) {
            arr[k] = rightArr[j];
            yield { type: 'swap', indices: [k], array: [...arr], message: 'Flushing remaining right elements' };
            j++;
            k++;
        }
    }

    async function* sort(left, right) {
        if (left < right) {
            const mid = Math.floor((left + right) / 2);
            yield* sort(left, mid);
            yield* sort(mid + 1, right);
            yield* merge(left, mid, right);
        }
    }

    yield* sort(0, n - 1);
}
