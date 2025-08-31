// there is set of nodes, 

// node has the following structure:
// {key: <number>, next: <ref. to the next node>}
// the set of nodes can have loops:
// Example: 1->4->3->8->4
// But it can be also without cycles: 1->3->7->null

// you have the root node. Please find the count of nodes, and
// the node making a loop (building the cycle)

// do the same, without using additional memory o(n)

// recommendations: implement this as a class. It should have the following public methods:

// constructor()

// createFromString(string listOfCSVIntegers) (example: createFromString(“1,2,1”))

// getCount() - returns number of nodes, for the  example 1->2->3->2, if called for the node 1, it should return 3.

// getLastNode() - returns the node the next var of which is null, or if the next var “makes a loop” i.e. refers on some previous node.

// example 1->2->3->2. getLastNode call for 1 should retrun node 3.

// getTheNodeByIndex(int idx)

// let count = 10
// let rootNode = 5
// let visited = new Set()
// let listOfNodes = makeNodes()


// console.log(listOfNodes)
// let result = findTheLoop(listOfNodes, listOfNodes[rootNode], 0)
// makeOutput(result)


// function findTheLoop(listOfNodes, rootNode, count) {
//     let countOfNodes = count
//     let curSize = visited.size
//     visited.add(rootNode.key)

//     if (visited.size === curSize) {
//         return [countOfNodes, rootNode.key]
//     }

//     countOfNodes++
//     let res = findTheLoop(listOfNodes, listOfNodes[rootNode.next.key - 1], countOfNodes)
//     return res
// }


// function makeNodes() {
//     let listOfNodes = []
//     for (let i = 0; i < count; i++) {
//         listOfNodes.push({ key: i + 1, next: null })
//     }

//     for (let i = 0; i < count; i++) {
//         let randIndex = randTo(count)
//         listOfNodes[i].next = listOfNodes[randIndex]
//     }

//     return listOfNodes
// }

// function randTo(max) {
//     return Math.floor(Math.random() * max)
// }


// function makeOutput() {
//     let output = ""
//     for (const key of visited) {
//         output += `${key} -> `
//     }
//     output += result[1]

//     console.log(`\n\nCount of nodes: ${result[0]}`)
//     console.log(`Node making a loop: ${result[1]}`)
//     console.log(`\n${output}`)
// }


class Node {
    constructor(key) {
        this.key = key;
        this.next = null
    }
}

class ListNode {
    constructor() {
        this.rootNode = null
        this.listOfNodes = []
    }

    createFromString(listOfCSVIntegers) {
        let integersList = listOfCSVIntegers.split(',').map(integer => Number(integer))
        this.listOfNodes = integersList.map(integer => new Node(integer))

        for (let i = 0; i < this.listOfNodes.length - 1; i++) {
            this.listOfNodes[i].next = this.listOfNodes[i + 1]
        }

        let lastNode = this.listOfNodes[this.listOfNodes.length - 1]
        for (let i = 0; i < this.listOfNodes.length - 1; i++) {
            if (this.listOfNodes[i].key === lastNode.key) {
                this.listOfNodes[this.listOfNodes.length - 2].next = this.listOfNodes[i]
                this.listOfNodes.pop()
                break
            }
        }

        return this.listOfNodes
    }

    getCount(rootNode) {
        this.getRootNode(rootNode)
        if (!this.rootNode) {
            return null
        }

        let meetingNode = this.detectCycle()
        let count = 0


        if (!meetingNode) {

            let cur = this.rootNode
            while (cur) {
                count++
                cur = cur.next
            }
            console.log(`Number of nodes ${count} from node ${rootNode}`)
            return count
        }

        let cycleLength = this.getCycleLength(meetingNode)

        let tailLength = 0;
        let node1 = this.rootNode;
        let node2 = this.rootNode;

        for (let i = 0; i < cycleLength; i++) {
            node2 = node2.next;
        }

        while (node1 !== node2) {
            node1 = node1.next;
            node2 = node2.next;
            tailLength++;
        }

        count = tailLength + cycleLength
        console.log(`Number of nodes ${count} from node ${rootNode}`)
        return count;
    }

    getLastNode(rootNode) {
        this.getRootNode(rootNode)
        if (!this.rootNode) {
            return null
        }

        let meetingNode = this.detectCycle()

        if (!meetingNode) {
            let cur = this.rootNode
            while (cur.next) {
                cur = cur.next
            }
            console.log(`Node next var of which is null is: ${cur.key}`)
            return cur.key
        }

        let cycleLength = this.getCycleLength(meetingNode)

        let node1 = this.rootNode;
        let node2 = this.rootNode;

        for (let i = 0; i < cycleLength; i++) {
            node2 = node2.next;
        }

        while (node1 !== node2) {
            node1 = node1.next;
            node2 = node2.next;
        }

        let cycleStart = node1;

        let cur = cycleStart;
        while (cur.next !== cycleStart) {
            cur = cur.next;
        }

        console.log(`Node that make a loop: ${cur.key}`)
        return cur.key;
    }

    getTheNodeByIndex(index) {
        let chosenNode = this.listOfNodes[index]
        let nextOutput = chosenNode.next == null ? `null` : `ref to Node ${chosenNode.next.key}`
        console.log(`Chosen node by index is: Node[${index}] {key: ${chosenNode.key}, next: ${nextOutput}} `)
        return chosenNode
    }

    detectCycle() {
        let slow = this.rootNode;
        let fast = this.rootNode;

        while (fast && fast.next) {
            slow = slow.next;
            fast = fast.next.next;

            if (slow === fast) {
                return fast;
            }
        }

        return null;
    }

    getRootNode(rootNode) {
        this.rootNode = null
        for (const node of this.listOfNodes) {
            if (node.key === rootNode) {
                this.rootNode = node
                break
            }
        }
        if (this.rootNode == null) {
            console.log(`\nThere is no rootNode such as ${rootNode}, choose another!!!`)
        }

    }

    getCycleLength(meetingNode) {
        let cycleLength = 1;
        let temp = meetingNode.next;
        while (temp !== meetingNode) {
            cycleLength++;
            temp = temp.next;
        }
        return cycleLength
    }

    createListOutput() {
        let output = `${this.listOfNodes[0].key}`
        for (const node of this.listOfNodes) {
            output += node.next !== null ? ` -> ${node.next.key}` : ` -> null`
        }
        console.log(output)
    }
}

let list = new ListNode()
let listOfNodes = list.createFromString('1,2,7,6,9,4,3,4')

list.createListOutput()
// console.log(listOfNodes)

//Type a key value of node. Example Node {key:4, next: Node{...}}, type getCount(4). The same with method getLastNode. Return count[number] or key value[number] of last Node or null
list.getCount(5)
list.getLastNode(1)

//Type a node's index of array. Return node by index [object]
list.getTheNodeByIndex(0)

