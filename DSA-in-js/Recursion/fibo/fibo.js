export function fibs(n) {
    if (n < 2) return [0] //base case

    const result = [0, 1]
    for (let i = 1; i < n - 1; i++) {
        let cur = result[i - 1] + result[i]
        result.push(cur)
    }

    return result
}

export function fibsRec(n) {
    if (n < 2) return [0] //base case
    if (n === 2) return [0, 1] //end of recursion

    const prev = fibsRec(n - 1)
    const result = [...prev]
    result.push(prev[n - 2] + prev[n - 3])
    return result
}