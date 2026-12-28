class HashSet {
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

    add(key) {
        const index = this.hash(key)
        if (index < 0 || index >= this.buckets.length) {
            throw new Error("Trying to access index out of bounds")
        }

        for (const existingKey of this.buckets[index]) {
            if (existingKey === key) return
        }

        this.buckets[index].push(key)
        this.size++

        if (this.size > this.capacity * this.loadFactor) this.resize()
    }

    has(key) {
        const index = this.hash(key)
        if (index < 0 || index >= this.buckets.length) {
            throw new Error("Trying to access index out of bounds")
        }

        for (const existingKey of this.buckets[index]) {
            if (existingKey === key) return true
        }

        return false
    }

    remove(key) {
        const index = this.hash(key)
        if (index < 0 || index >= this.buckets.length) {
            throw new Error("Trying to access index out of bounds")
        }
        
        const keyIndex = this.buckets[index].findIndex(existingKey => existingKey === key)
        if (keyIndex >= 0) {
            this.buckets[index].splice(keyIndex, 1)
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
        for (const bucket of this.buckets) bucket.length = 0
    }

    keys() {
        const allKeys = []

        for (const bucket of this.buckets) {
            bucket.forEach(key => allKeys.push(key))
        }

        return allKeys
    }

    resize() {
        const oldKeys = this.keys()
        const oldCapacity = this.capacity
        this.capacity *= 2
        this.clear()
        for (let i = oldCapacity; i < this.capacity; i++) {
            this.buckets.push([])
        }

        oldKeys.forEach(key => this.add(key))
    }
}

const set = new HashSet()

set.add('apple')
set.add('banana')
set.add('carrot')
set.add('apple') // duplicate

console.log(set.length()) // 3
console.log(set.has('apple')) // true
console.log(set.has('zebra')) // false
console.log(set.remove('banana')) // true
console.log(set.length()) // 2
console.log(set.keys()) // 2 keys

set.clear()
console.log(set.length()) // 0
console.log(set.keys()) // []

const largeSet = new HashSet()

for (let i = 1; i <= 13; i++) {
    largeSet.add(`key${i}`)
}

console.log(largeSet.capacity) // 32
console.log(largeSet.buckets.length) // 32
console.log(largeSet.length()) // 13
console.log(largeSet.has('key13')) // true