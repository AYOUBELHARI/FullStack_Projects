export function mergeSort(arr) {
    if (arr.length <= 1) return arr//base case

    const mid = arr.length >> 1
    const leftArr = mergeSort(arr.slice(0, mid))
    const rightArr = mergeSort(arr.slice(mid))

    return merge(leftArr, rightArr)
}

export function merge(left, right) {
    const result = []
    let l = 0, r = 0
    while(l < left.length && r < right.length) {
        result.push(left[l] <= right[r] ? left[l++] : right[r++])
    }

    return result.concat(left.slice(l), right.slice(r))
}