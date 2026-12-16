const totalIntegers = function(input, total = 0) {
    // if it's not object or array return undefined
    if (typeof input !== 'object') return undefined
    // else take each value and check if it's num
    // if is num increase total
    // else use recursion so if the value is an object or array itself will do the same
    if (Array.isArray(input)) {
        input.forEach(arr => {
            if (typeof arr === 'number') total++
            else totalIntegers(arr, total)
        })
    } else {
        for (let key in input) {
            if (typeof input[key] === 'number') total++
            else totalIntegers(input[key], total)
        }
    }
    // return total
    return total
};
  
// Do not edit below this line
module.exports = totalIntegers;
