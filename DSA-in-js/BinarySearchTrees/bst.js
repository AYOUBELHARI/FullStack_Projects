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
        let parentNode = this.root
        if (value === parentNode.data) return null
        else if (value < parentNode.data) {
            let currentNode = parentNode.left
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
        } else {
            let currentNode = parentNode.right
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

const testTree = new Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9])

testTree.insert(6)
testTree.insert(10)
testTree.insert(6) // Duplicate: should do nothing
testTree.insert(2)

prettyPrint(testTree.root)

console.log(testTree.findParent(4).data)  // 7
console.log(testTree.findParent(23).data) // 9
console.log(testTree.findParent(7))       // null
console.log(testTree.findParent(100))     // null