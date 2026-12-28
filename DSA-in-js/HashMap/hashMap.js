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

        for (const pair of this.buckets[index]) {
            if(pair[0] === key) return pair[1]
        }

        return undefined
    }

    has(key) {
        const index = this.hash(key)

        for (const pair of this.buckets[index]) {
            if (pair[0] === key) return true
        }

        return false
    }

    remove(key) {
        const bucketsIndex = this.hash(key)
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

// console.log(test.capacity)
// console.log(test.loadFactor)
// console.log(test.size)
// console.log(test.buckets.length)

// test.buckets[0].push(['apple', 'red'])

// console.log(test.buckets[0])
// console.log(test.buckets[1])

// console.log(test.hash('apple'))
// console.log(test.hash('banana'))
// console.log(test.hash('elephant'))

// test.set('apple', 'yellow')
// test.set('banana', 'yellow')
// test.set('apple', 'green')
// test.set('orange', 'orange')
// test.set('strawberry', 'red')
// test.set('apple', 'red')

// console.log(test.size)
// console.log(test.buckets[10])
// console.log(test.buckets[5])

// console.log(test.get('apple'))
// console.log(test.get('unknown'))
// console.log(test.has('banana'))
// console.log(test.has('unknown'))

// console.log(test.remove('apple'))
// console.log(test.remove('unknown'))
// console.log(test.length())

// console.log(test.keys())
// console.log(test.values())
// console.log(test.entries())
// test.clear()
// console.log(test.entries())

for (let i = 1; i <= 13; i++) {
    test.set(`key${i}`, `value${i}`)
}

console.log(test.capacity)      // 32
console.log(test.buckets.length) // 32
console.log(test.size)          // 13
console.log(test.entries())     // 13 entries

console.log(test.get('key1'))
console.log(test.get('key13'))