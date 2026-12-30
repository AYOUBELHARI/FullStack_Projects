class Node {
    constructor(data) {
        this.data = data
        this.left = null
        this.right = null
    }
}

class Tree {
    constructor(array) {
        const sortedArray = this.prepare(array)
        this.root = this.buildTree(sortedArray)
    }

    buildTree(array) {
        if (array.length === 0) return null

        const middle = Math.floor(array.length / 2)
        const root = new Node(array[middle])
        root.left = this.buildTree(array.slice(0, middle))
        root.right = this.buildTree(array.slice(middle + 1))
        return root
    }

    prepare(array) {
        if (!Array.isArray(array)) return null

        const sortedArray = [...new Set(array)].sort((a, b) => a - b)
        return sortedArray
    }

    includes(value) {
        let currentNode = this.root
        while (currentNode) {
            if (value === currentNode.data) return true
            if (value < currentNode.data) {
                currentNode = currentNode.left
            } else {
                currentNode = currentNode.right
            }
        }
        return false
    }

    insert(value) {
        if (!value) return
        const newNode = new Node(value)
        let currentNode = this.root
        while (currentNode) {
            if (value === currentNode.data) return
            else if (value < currentNode.data) {
                if (!currentNode.left) {
                    currentNode.left = newNode
                    return
                }
                currentNode = currentNode.left
            } else {
                if (!currentNode.right) {
                    currentNode.right = newNode
                    return
                }
                currentNode = currentNode.right
            }
        }
        return
    }

    findNode(value) {
        let currentNode = this.root
        while (currentNode) {
            if (value === currentNode.data) return currentNode
            if (value < currentNode.data) {
                currentNode = currentNode.left
            } else {
                currentNode = currentNode.right
            }
        }
        return null
    }

    findParent(value) {
        let currentNode = this.root
        let parentNode = null
        while(currentNode) {
            if (value === currentNode.data) return parentNode
            else if (value < currentNode.data) {
                parentNode = currentNode
                currentNode = currentNode.left
            } else {
                parentNode = currentNode
                currentNode = currentNode.right
            }
        }
        return null
    }

    deleteItem(value) {
        let currentNode = this.findNode(value)
        let parentNode = this.findParent(value)
        if (!currentNode) return
        if (!currentNode.left && !currentNode.right) {
            if (!parentNode) { this.root = null; return }
            if (parentNode.left === currentNode) parentNode.left = null
            else parentNode.right = null
        } else if (!currentNode.right) {
            if (!parentNode) { this.root = this.root.left; return }
            if (parentNode.left === currentNode) parentNode.left = currentNode.left
            else parentNode.right = currentNode.left
        } else if (!currentNode.left) {
            if (!parentNode) { this.root = this.root.right; return }
            if (parentNode.left === currentNode) parentNode.left = currentNode.right
            else parentNode.right = currentNode.right
        } else {
            const successor = this.inOrderSuccessor(currentNode)
            this.deleteItem(successor)
            currentNode.data = successor
        }
    }

    inOrderSuccessor(node) {
        let currentNode = node.right
        while(currentNode.left) {
            currentNode = currentNode.left
        }
        return currentNode.data
    }
}

const prettyPrint = (node, prefix = '', isLeft = true) => {
    if (node === null || node === undefined) {
        return
    }

    prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false)

    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`)

    prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true)
}

console.log('Test full tree (deletion)')
const testTree = new Tree([1, 2, 3, 4, 5, 6, 7])
console.log('Before')
prettyPrint(testTree.root)
console.log('Deleting 4')
testTree.deleteItem(4)
console.log('After')
prettyPrint(testTree.root)

console.log('Test single Tree (deletion)')
console.log('Before')
const singleTree = new Tree([10])
prettyPrint(singleTree.root)
singleTree.deleteItem(10)
console.log('Deleting 10')
console.log('After')
prettyPrint(singleTree.root)

console.log('Test left child Tree (deletion)')
const leftChildTree = new Tree([1, 2, 3, 4, 5])
console.log('Before')
prettyPrint(leftChildTree.root)
console.log('Deleting 5')
leftChildTree.deleteItem(5)
console.log('After')
prettyPrint(leftChildTree.root)

console.log('Test right child Tree (deletion)')
const rightChildTree = new Tree([1, 2, 3, 4, 6])
rightChildTree.insert(5)
console.log('Before')
prettyPrint(rightChildTree.root)
console.log('Deleting 4')
rightChildTree.deleteItem(4)
console.log('After')
prettyPrint(rightChildTree.root)

console.log('--------------------------right')
const rightTree = new Tree([1])
rightTree.insert(2)
rightTree.insert(3)
console.log('Before')
prettyPrint(rightTree.root)
console.log('Deleting 1')
rightTree.deleteItem(1)
console.log('After')
prettyPrint(rightTree.root)

console.log('--------------------------left')
const leftTree = new Tree([3])
leftTree.insert(2)
leftTree.insert(1)
console.log('Before')
prettyPrint(leftTree.root)
console.log('Deleting 3')
leftTree.deleteItem(3)
console.log('After')
prettyPrint(leftTree.root)