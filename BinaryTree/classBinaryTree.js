// Implement the following methods to work with Binary_search_tree
// Use node objects like: 

// let binTree = { root: null };
// let node = { key: 10, left: null, right: null, parent: null };

// Methods:
// addLeaf(binTree, nodeId) ✓✓✓
// getSortedArray(node) -> returns array of keys;
// deleteNode(binTree, nodeToDelete); ✓✓✓
// findLeaf(binTree.root, keyOfNodeToFind); ✓✓✓
// try implement as 2 variants: findLeafRecursive(binTree.root, keyOfNode); and findLeafIterative(binTree.root, keyOfNode); ✓✓✓

// binTreeToString(binTree); ✓✓✓
// should output nodes as:
// key: xx, leftKey: xx, rightKey: xx


class Node {
    constructor(key, left, right, parent) {
        this.key = key
        this.left = null
        this.right = null
        this.parent = null
    }
}

class BinaryTree {
    constructor() {
        this.root = null
    }

    addLeaf(binTree, nodeId) {
        let newNode = new Node(nodeId)
        if (this.root === null) {
            binTree.root = newNode
            return
        }

        let current = binTree.root
        while (true) {
            if (current.key === nodeId) {
                console.log(`Node with key ${nodeId} already exists`)
                return null
            } else if (current.key > newNode.key && current.left !== null) {
                current = current.left
            } else if (current.key < newNode.key && current.right !== null) {
                current = current.right
            }
            else {
                break
            }
        }

        if (current.key > newNode.key) {
            current.left = newNode
        } else {
            current.right = newNode
        }
        newNode.parent = current

        return newNode

        // if (binTree.root === null) {
        //     binTree.root = new Node(nodeId)
        //     return
        // }
        // if (binTree.key === nodeId) {
        //     console.log("Duplicates are not allowed")
        //     return
        // }

        // if (binTree.root.key > nodeId) {
        //     binTree.left = this.addLeaf(binTree.root.left, nodeId)
        // } else if (binTree.root.key < nodeId) {
        //     binTree.right = this.addLeaf(binTree.root.right, nodeId)
        // }
    }

    findLeaf(root, keyOfNodeToFind) {
        if (root === null || keyOfNodeToFind === root.key) {
            let output = `The Node ${keyOfNodeToFind} is`
            output += root === null ? ` not found` : ` found`
            console.log(output)
            return root
        } else if (root.key > keyOfNodeToFind) {
            return this.findLeaf(root.left, keyOfNodeToFind)
        } else {
            return this.findLeaf(root.right, keyOfNodeToFind)
        }

        // let current = root
        // while (true) {
        //     if (current === null || keyOfNodeToFind === current.key) {
        //         break
        //     } else if (current.key > keyOfNodeToFind) {
        //         current = current.left
        //     } else {
        //         current = current.right
        //     }
        // }

        // let output = `The Node ${keyOfNodeToFind} is`
        // output += current === null ? ` not found` : ` found`
        // console.log(output)
        // return current
    }

    deleteNode(root, nodeToDelete) {
        let foundedNode = this.findLeaf(root, nodeToDelete)
        if (!foundedNode) {
            return null
        }
        let parentNode = foundedNode.parent


        if (foundedNode.left === null) {
            this.shiftNode(parentNode, foundedNode.right, foundedNode)
        } else if (foundedNode.right === null) {
            this.shiftNode(parentNode, foundedNode.left, foundedNode)
        } else {
            let successor = this.findLowestSuccessor(foundedNode.right)
            foundedNode.key = successor.key
            this.deleteNode(successor, successor.key)
        }

        return foundedNode
    }

    shiftNode(parentNode, nodeShiftedSide, foundedNode) {
        if (parentNode === null) {
            this.root = nodeShiftedSide
            if (nodeShiftedSide) {
                nodeShiftedSide.parent = null
            }
            return
        }

        if (parentNode.left === foundedNode) {
            parentNode.left = nodeShiftedSide
        } else {
            parentNode.right = nodeShiftedSide
        }

        if (nodeShiftedSide !== null) {
            nodeShiftedSide.parent = parentNode
        }
    }

    findLowestSuccessor(node) {
        while (node.left !== null) {
            node = node.left
        }
        return node
    }

    getSortedArray(node) {
        if (node === null) {
            return []
        }

        let sortedArray = []
        sortedArray = [...sortedArray, ...this.getSortedArray(node.left)]
        sortedArray.push(node.key)
        sortedArray = [...sortedArray, ...this.getSortedArray(node.right)]
        return sortedArray
    }

    binTreeToString(root) {
        if (root !== null) {
            this.binTreeToString(root.left)
            console.log(`(key: ${root.key}, leftKey: ${root.left === null ? null : root.left.key}, rightKey: ${root.right === null ? null : root.right.key});  `)
            this.binTreeToString(root.right)
        }

    }


}

// let binTree = new BinaryTree()
// binTree.addLeaf(binTree, 7);
// binTree.addLeaf(binTree, 11);
// binTree.addLeaf(binTree, 9);
// binTree.addLeaf(binTree, 5);
// binTree.addLeaf(binTree, 3);
// binTree.addLeaf(binTree, 4);
// binTree.addLeaf(binTree, 2);
// binTree.addLeaf(binTree, 25);
// binTree.addLeaf(binTree, 12);
// binTree.addLeaf(binTree, 11.5);
// binTree.addLeaf(binTree, 11.8);
// binTree.addLeaf(binTree, 8.5);
// binTree.addLeaf(binTree, 11.69)
// binTree.addLeaf(binTree, 8.7);
// binTree.addLeaf(binTree, 9.1);

// binTree.findLeaf(binTree.root, 11) === null ? console.log(`The Node is not found`) : console.log(`The Node is found`);
// binTree.deleteNode(binTree.root, 11);
// binTree.findLeaf(binTree.root, 11) === null ? console.log(`The Node is not found`) : console.log(`The Node is found`);

// binTree.findLeaf(binTree.root, 9.1) === null ? console.log(`The Node is not found`) : console.log(`The Node is found`);

// binTree.findLeaf(binTree.root, 11);
// binTree.deleteNode(binTree.root, 11);
// binTree.findLeaf(binTree.root, 11);

// binTree.findLeaf(binTree.root, 9.1);
// binTree.findLeaf(binTree.root, 9.2);

// let sortedArray = binTree.getSortedArray(binTree.root)
// console.log(sortedArray)

// binTree.binTreeToString(binTree.root)