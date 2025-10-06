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


class Node {
    constructor(key, next) {
        this.key = key;
        this.next = null
    }
}

class ListNode {
    constructor() {
        this.rootNode = null
    }


    // ~~~~~~~~~~~~~  Main Methods  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

    createFromString(listOfCSVIntegers) {
        let integersList = listOfCSVIntegers.split(',').map(integer => Number(integer))
        this.rootNode = new Node(integersList[0])
        let currentNode = this.rootNode

        for (let i = 1; i < integersList.length; i++) {
            let repeatNode = this.rootNode

            while (repeatNode) {
                if (repeatNode.key === integersList[i]) {
                    currentNode.next = repeatNode
                    return this.rootNode
                }
                repeatNode = repeatNode.next;
            }

            let newNode = new Node(integersList[i])
            currentNode.next = newNode
            currentNode = newNode
        }

        return this.rootNode
    }

    getCount(keyOfChosenNode) {
        let chosenNode = this.getchosenNode(keyOfChosenNode)
        if (!chosenNode) {
            return null
        }

        let meetingNode = this.detectCycle()
        let count = 0


        if (!meetingNode) {
            let cur = chosenNode
            while (cur) {
                count++
                cur = cur.next
            }
            console.log(`Quantity of nodes from node ${keyOfChosenNode} is: ${count}`)
            return count
        }

        let cycleLength = this.getCycleLength(meetingNode)

        let tailLength = 0;
        let node1 = chosenNode;
        let node2 = chosenNode;

        for (let i = 0; i < cycleLength; i++) {
            node2 = node2.next;
        }

        while (node1 !== node2) {
            node1 = node1.next;
            node2 = node2.next;
            tailLength++;
        }

        count = tailLength + cycleLength
        console.log(`Quantity of nodes from node ${keyOfChosenNode} is: ${count}`)
        return count;
    }

    getLastNode(keyOfChosenNode) {
        let chosenNode = this.getchosenNode(keyOfChosenNode)
        if (!chosenNode) {
            return null
        }

        let meetingNode = this.detectCycle()

        if (!meetingNode) {
            let cur = chosenNode
            while (cur.next) {
                cur = cur.next
            }
            console.log(`Node next var of which is null is: ${cur.key}`)
            return cur.key
        }

        let cycleLength = this.getCycleLength(meetingNode)

        let node1 = chosenNode;
        let node2 = chosenNode;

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

        console.log(`The last node before the cycle is: ${cur.key}`)
        return cur.key;
    }

    getTheNodeByIndex(index) {
        let current = this.rootNode
        let chosenNode
        for (let i = 0; i < index; i++) {
            current = current.next
        }
        chosenNode = current

        let nextOutput = chosenNode.next === null ? `null` : `ref to Node ${chosenNode.next.key}`
        console.log(`Chosen node by index(${index}) is: Node {key: ${chosenNode.key}, next: ${nextOutput}} `)
        return chosenNode
    }



    // ~~~~~~~~~~~~~  Helping Methods  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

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

    getCycleLength(meetingNode) {
        let cycleLength = 1;
        let temp = meetingNode.next;
        while (temp !== meetingNode) {
            cycleLength++;
            temp = temp.next;
        }
        return cycleLength
    }

    getchosenNode(chosenNode) {
        let current = this.rootNode
        let map = new Map()

        while (current.next) {
            if (chosenNode === current.key) {
                return current
            }

            if (map.has(current.key)) {
                break
            }

            map.set(current.key, current)
            current = current.next
        }

        console.log(`\nThere is no rootNode such as ${rootNode}, choose another!!!`)
    }

    createListOutput() {
        let output = `${this.rootNode.key}`
        let current = this.rootNode
        let map = new Map()
        while (current?.next || current?.next === null) {
            if (map.has(current.key)) {
                break
            }

            output += current.next !== null ? ` -> ${current.next.key}` : ` -> null`
            map.set(current.key, current)
            current = current.next
        }
        console.log(output)
    }
}

let list = new ListNode()
let listOfNodes = list.createFromString('1,2,7,4,3,4')
list.createListOutput()


//Type a key value of node. Example Node {key:4, next: Node{...}}, type getCount(4). The same with method getLastNode. Return count(type:number) or key value(type:number) of last Node or null
list.getCount(3)
list.getLastNode(2)

//Type a node's index of array. Return node by index (type:object)
list.getTheNodeByIndex(5)