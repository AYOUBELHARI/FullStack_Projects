import {mergeSort, merge} from "./mergeSort.js";

test("handle empty input", () => {
    expect(mergeSort([])).toStrictEqual([])
})

test("Using a recursive merge sort methodology to one number", () => {
    expect(mergeSort([48])).toStrictEqual([48])
})

test("Using a recursive merge sort methodology to a sorted array", () => {
    expect(mergeSort([1, 2, 3, 4, 5])).toStrictEqual([1, 2, 3, 4, 5])
})

test("Using a recursive merge sort methodology to a unsorted array", () => {
    expect(mergeSort([1, 3, 5, 2, -1, 4])).toStrictEqual([-1, 1, 2, 3, 4, 5])
})

test("Using a recursive merge sort methodology to a unsorted array", () => {
    expect(mergeSort([0, -53, 100, 127, 89])).toStrictEqual([-53, 0, 89, 100, 127])
})