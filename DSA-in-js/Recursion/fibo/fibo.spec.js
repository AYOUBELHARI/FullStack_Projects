import { fibs, fibsRec } from "./fibo.js";

describe ("fibs()", () => {
    test("Returns an array containing a number from the Fibonacci sequence", () => {
        expect(fibs(1)).toStrictEqual([0])
    })

    test("Returns an array containing that many numbers from the Fibonacci sequence", () => {
        expect(fibs(8)).toStrictEqual([0, 1, 1, 2, 3, 5, 8, 13])
    })
})

describe ("fibsRec()", () => {
    test("Recursively returns an array containing a number from the Fibonacci sequence", () => {
        expect(fibsRec(1)).toStrictEqual([0])
    })

    test("Recursively returns an array containing that many numbers from the Fibonacci sequence", () => {
        expect(fibsRec(10)).toStrictEqual([0, 1, 1, 2, 3, 5, 8, 13, 21, 34])
    })
})