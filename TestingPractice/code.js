export const capitalize = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1)
}

export const reverseString = (string) => {
    return string.split("").reverse().join("")
}

export const calculator = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    multiply: (a, b) => a * b,
    divide: (a, b) => a / b
}

export const caesarCipher = (string, num) => {
    const alphabet = "abcdefghijklmnopqrstuvwxyz"
    num = ((num % 26) + 26) % 26 // Ensure the shift is within the bounds of the alphabet
    if (num === 0) return string
    const shiftedAlphabet = alphabet.slice(num) + alphabet.slice(0, num) // Create a mapping of original letters to shifted letters
    return string.split("").map(char => {
        const index = alphabet.indexOf(char.toLowerCase())
        if (index === -1) return char // If the character is not in the alphabet, return it unchanged
        const shiftedChar = shiftedAlphabet[index]
        return char === char.toUpperCase() ? shiftedChar.toUpperCase() : shiftedChar
    }).join("")
}

export const analyzeArray = (arr) => {
    return { 
        average: arr.reduce((sum, num) => sum + num, 0) / arr.length,
        max: Math.max(...arr),
        min: Math.min(...arr),
        length: arr.length
    }
}