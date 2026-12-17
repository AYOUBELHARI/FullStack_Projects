const totalIntegers = function(input) {
    if (typeof input !== 'object' || input === null) return undefined;

    let total = 0;
    for (const value of Object.values(input)) {
        if (Number.isInteger(value)) total++;
        else if (typeof value === 'object' && value !== null) total += totalIntegers(value);
    }
    return total;
};

module.exports = totalIntegers;