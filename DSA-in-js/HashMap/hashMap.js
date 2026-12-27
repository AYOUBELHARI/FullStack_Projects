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
}

const test = new HashMap()

// console.log(test.capacity)    // 16
// console.log(test.loadFactor)  // 0.75
// console.log(test.size)        // 0
// console.log(test.buckets.length) // 16
 
// test.buckets[0].push(['apple', 'red'])

// console.log(test.buckets[0])
// console.log(test.buckets[1])

console.log(test.hash('apple'))
console.log(test.hash('banana'))
console.log(test.hash('elephant'))