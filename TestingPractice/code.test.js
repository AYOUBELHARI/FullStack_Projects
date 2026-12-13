import { capitalize } from './code.js'
import { reverseString } from './code.js'
import { calculator } from './code.js'
import { caesarCipher } from './code.js'
import { analyzeArray } from './code.js'

describe('capitalize()', () => {
    test('capitalizes the first character of a lowercase string', () => {
        expect(capitalize("hello")).toBe("Hello")
    })

    test('capitalizes the first character of another string', () => {
        expect(capitalize("world")).toBe("World")
    })

    test('preserves the remaining characters', () => {
        expect(capitalize("hELLO")).toBe("HELLO")
    })
})

describe('reverseString()', () => {
    test('reverse a string', () => {
        expect(reverseString("hello")).toBe("olleh")
    })

    test('reverse another string', () => {
        expect(reverseString("world")).toBe("dlrow")
    })

    test('reverse just a character', () => {
        expect(reverseString("a")).toBe("a")
    })
})

describe('calculator()', () => {
    test('adds two numbers', () => {
        expect(calculator.add(2, 3)).toBe(5)
    })

    test('subtracts two numbers', () => {
        expect(calculator.subtract(5, 3)).toBe(2)
    })

    test('multiplies two numbers', () => {
        expect(calculator.multiply(2, 3)).toBe(6)
    })
    
    test('divides two numbers', () => {
        expect(calculator.divide(6, 3)).toBe(2)
    })
})

describe('caesarCipher()', () => {
    test('shifts lowercase letters', () => {
        expect(caesarCipher('hello', 3)).toBe('khoor')
    })

    test('wraps around the alphabet', () => {
        expect(caesarCipher('xyz', 3)).toBe('abc')
    })

    test('preserves letter case', () => {
        expect(caesarCipher('HeLLo', 3)).toBe('KhOOr')
    })

    test('preserves punctuation and spaces', () => {
        expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!')
    })

    test('handles a shift factor of zero', () => {
        expect(caesarCipher('Hello', 0)).toBe('Hello')
    })

    test('handles negative shift factors', () => {
        expect(caesarCipher('abc', -1)).toBe('zab')
    })
})

describe('analyzeArray()', () => {
    test('Calculates all four properties correctly', () => {
        expect(analyzeArray([1, 2, 3, 4, 5])).toEqual({
            average: 3,
            min: 1,
            max: 5,
            length: 5
        })
    })

    test('Handles an array containing one number', () => {
        expect(analyzeArray([5])).toEqual({
            average: 5,
            min: 5,
            max: 5,
            length: 1
        })
    })

    test('Handles negative numbers', () => {
        expect(analyzeArray([-1, -2, -3, -4, -5])).toEqual({
            average: -3,
            min: -5,
            max: -1,
            length: 5
        })
    })

    test('Handles decimal numbers', () => {
        expect(analyzeArray([1.5, 2.5, 3.5])).toEqual({
            average: 2.5,
            min: 1.5,
            max: 3.5,
            length: 3
        })
    })

    test('handles an array containing zero', () => {
        expect(analyzeArray([0, 0, 0])).toEqual({
            average: 0,
            min: 0,
            max: 0,
            length: 3
        })
    })
})