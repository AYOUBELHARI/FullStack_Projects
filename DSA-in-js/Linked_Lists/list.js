class Node {
    constructor(value, nextNode = null) {
        this.value = value
        this.nextNode = next
    }
}

class LinkedList {
    constructor() {
        this.head = null
        this.size = 0
    }
    
    //insert first node
    prepend(value) {
        this.head = new Node(value, this.head)
        this.size++
    }

    //insert last node
    append(value) {
        if (!this.head) prepend(value);
        else {
            let node = new Node(value)
            let current = this.head
            while(current.next) {
                current = current.next
            }
            current.next = node
        }

        this.size++
    }

    //insert node by index
    insertAt(value, index) {
        if (index < 0 || index > this.size) return;
        //if insert At First
        if (index === 0) prepend(value);
        else {
            let node = new Node(value)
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
        if (index < 0 || index >= this.size) return null;
        let count = 0
        let current = this.head

        while(count < index) {
            current = current.next
            count++
        }

        console.log(current.value)
    }

    //remove node by index
    removeAt(index) {
        if (index < 0 || index >= this.size) return;
    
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
    
    //print list
    printListvalue() {
        let current = this.head
        while(current) {
            console.log(current.value)
            current = current.next
        }
    }

    //get list size
    size = () => this.size

    //clear list
    clearList() {
        this.head = null
        this.size = 0
    }

}

const list = new LinkedList()
list.prepend(2)
list.prepend(0)
list.append(3)
list.insertAt(1, 1)
list.removeAt(1)
list.printListvalue()
list.getAt(2)
console.log(list)
list.clearList()