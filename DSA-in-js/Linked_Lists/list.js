class Node {
    constructor(data, next = null) {
        this.data = data
        this.next = next
    }
}

class LinkedList {
    constructor() {
        this.head = null
        this.size = 0
    }
    
    //insert first node
    insertFirst(data) {
        this.head = new Node(data, this.head)
        this.size++
    }

    //insert last node
    insertLast(data) {
        if (!this.head) insertFirst(data);
        else {
            let node = new Node(data)
            let current = this.head
            while(current.next) {
                current = current.next
            }
            current.next = node
        }

        this.size++
    }

    //insert node by index
    insertAt(data, index) {
        if (index < 0 || index > this.size) return;
        //if insert At First
        if (index === 0) this.insertFirst(data);
        else {
            let node = new Node(data)
            let count = 0
            let current, prev;
            current = this.head

            while(count < index) {
                prev = current //the node before index
                current = current.next //the node after index
                count++
            }

            node.next = current
            prev.next = node
            this.size++
        }
    }

    //get node by index
    getAt(index) {
        if (index < 0 || index >= this.size) return undefined;
        let count = 0
        let current = this.head

        while(count < index) {
            current = current.next
            count++
        }

        console.log(`data at index ${index} -- ${current.data}`)
    }
    
    //get the size of list
    sizeOfList() {
        console.log(`size of List -- ${this.size}`)
    }

    //get the first node
    headOfList() {
        if (!this.head) return undefined
        console.log(`head of List -- ${this.head.data}`)
    }

    //get the last node
    tailOfList() {
        if(!this.head) return undefined
        let current = this.head

        while (current.next) {
            current = current.next
        }
        console.log(`tail of List -- ${current.data}`)
    }

    //remove node by index
    removeAt(index) {
        if (index < 0 || index >= this.size) return undefined;
    
        let current = this.head
    
        if (index === 0) this.head = current.next;
        else {
            let count = 0
            let prev
            while(count < index) {
                prev = current
                current = current.next
                count++
            }
            prev.next = current.next
        }
        this.size--
    }

    //check value in list
    contains(value) {
        if (!this.head) return undefined
        let current = this.head

        while(current) {
            if (current.data === value) {
                console.log(value, `is in List`)
                return true
            }
            current = current.next
        }

        console.log(value, `is not in List`)
        return false
    }

    //find index of value
    findIndex(value) {
        if (!this.head) return undefined
        let current = this.head
        let index = 0

        while(current) {
            if (current.data === value) {
                console.log(`index of ${value} is ${index}`)
                return index
            }
            current = current.next
            index++
        }

        console.log(value, `is not in List`)
        return -1
    }

    
    //print list
    printListData() {
        let current = this.head
        let list = []
        while(current) {
            list.push(current.data)
            current = current.next
        }
        console.log(`List --`, [...list])
    }
    
    //list to String
    toString() {
        let current = this.head
        let string = []
        while(current) {
            string.push(`(${current.data}) --> `)
            current = current.next
        }
        string.push(`null`)

        string = string.join('')
        console.log(string)
    }
    
    //clear list
    clearList() {
        this.head = null
        this.size = 0
    }
}