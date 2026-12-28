class HashMap {
    constructor() {
        this.capacity = 16
        this.loadFactor = 0.75
        this.size = 0
        this.buckets = []
        for (let i = 0; i < this.capacity; i++) {
            this.buckets.push([])
        }
    }

    hash(key) {
        let hashCode = 0
        const primeNum = 31

        for(let i = 0; i < key.length; i++) {
            hashCode = (primeNum * hashCode + key.charCodeAt(i)) % this.capacity
        }

        return hashCode
    }

    set(key, value) {
        const index = this.hash(key)
        if (index < 0 || index >= this.buckets.length) {
            throw new Error("Trying to access index out of bounds")
        }

        for(const pair of this.buckets[index]) {
            if (pair[0] === key) {
                pair[1] = value
                return
            }
        }

        this.buckets[index].push([key, value])
        this.size++

        if (this.size > this.capacity * this.loadFactor) this.resize()
    }

    get(key) {
        const index = this.hash(key)
        if (index < 0 || index >= this.buckets.length) {
            throw new Error("Trying to access index out of bounds")
        }

        for (const pair of this.buckets[index]) {
            if(pair[0] === key) return pair[1]
        }

        return undefined
    }

    has(key) {
        const index = this.hash(key)
        if (index < 0 || index >= this.buckets.length) {
            throw new Error("Trying to access index out of bounds")
        }

        for (const pair of this.buckets[index]) {
            if (pair[0] === key) return true
        }

        return false
    }

    remove(key) {
        const bucketsIndex = this.hash(key)
        if (bucketsIndex < 0 || bucketsIndex >= this.buckets.length) {
            throw new Error("Trying to access index out of bounds")
        }

        const pairIndex = this.buckets[bucketsIndex].findIndex(pair => pair[0] === key)
        if(pairIndex >= 0) {
            this.buckets[bucketsIndex].splice(pairIndex, 1)
            this.size--
            return true
        }

        return false
    }

    length() {
        return this.size
    }

    clear() {
        this.size = 0

        for (const bucket of this.buckets) {
            bucket.length = 0
        }
    }

    keys() {
        const result = []

        for (const entry of this.buckets) {
            entry.forEach((pair) => {
                result.push(pair[0])
            })
        }

        return result
    }

    values() {
        const result = []

        for (const entry of this.buckets) {
            entry.forEach((pair) => {
                result.push(pair[1])
            })
        }

        return result
    }

    entries() {
        const result = []

        for (const entry of this.buckets) {
            entry.forEach((pair) => {
                result.push([...pair])
            })
        }

        return result
    }

    resize() {
        const oldEntries = this.entries()
        const oldCapacity = this.capacity
        this.capacity *= 2
        this.clear()

        for (let i = oldCapacity; i < this.capacity; i++) {
            this.buckets.push([])
        }

        oldEntries.forEach((pair) => {
            this.set(pair[0], pair[1])
        })
    }
}

const test = new HashMap()

test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')
test.set('apple', 'green')
test.set('dog', 'black')
test.set('jacket', 'red')
test.set('moon', 'silver')

console.log(test.entries()) // [['apple', 'green'], ['banana', 'yellow'], ['carrot', 'orange'], ['dog', 'black'], ['elephant', 'gray'], ['frog', 'green'], ['grape', 'purple'], ['hat', 'black'], ['ice cream', 'white'], ['jacket', 'red'], ['kite', 'pink'], ['lion', 'golden'], ['moon', 'silver']]
console.log(test.get('apple')) // 'green'
console.log(test.get('banana')) // 'yellow'
console.log(test.has('carrot')) // true
console.log(test.has('zebra')) // false
console.log(test.remove('dog')) // true
console.log(test.entries()) // [['apple', 'green'], ['banana', 'yellow'], ['carrot', 'orange'], ['elephant', 'gray'], ['frog', 'green'], ['grape', 'purple'], ['hat', 'black'], ['ice cream', 'white'], ['jacket', 'red'], ['kite', 'pink'], ['lion', 'golden'], ['moon', 'silver']]
console.log(test.length()) // 12
console.log(test.keys()) // ['apple', 'banana', 'carrot', 'elephant', 'frog', 'grape', 'hat', 'ice cream', 'jacket', 'kite', 'lion', 'moon']
console.log(test.values()) // ['green', 'yellow', 'orange', 'gray', 'green', 'purple', 'black', 'white', 'red', 'pink', 'golden', 'silver']