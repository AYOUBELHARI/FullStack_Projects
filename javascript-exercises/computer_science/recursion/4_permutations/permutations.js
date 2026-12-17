const permutations = function(array) {
    if (array.length <= 1 ) return [[...array]]

    const result = []
    array.forEach((item, i) => {
        const rest = [...array.slice(0, i), ...array.slice(i + 1)]
        permutations(rest).forEach(p => result.push([item, ...p]))
    });

    return result
};
  
// Do not edit below this line
module.exports = permutations;
