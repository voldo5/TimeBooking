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

let count = 10
let rootNode = 5
let visited = new Set()
let listOfNodes = makeNodes()


console.log(listOfNodes)
let result = findTheLoop(listOfNodes, listOfNodes[rootNode], 0)
makeOutput(result)


function findTheLoop(listOfNodes, rootNode, count) {
    let countOfNodes = count
    let curSize = visited.size
    visited.add(rootNode.key)

    if (visited.size === curSize) {
        return [countOfNodes, rootNode.key]
    }

    countOfNodes++
    let res = findTheLoop(listOfNodes, listOfNodes[rootNode.next.key - 1], countOfNodes)
    return res
}


function makeNodes() {
    let listOfNodes = []
    for (let i = 0; i < count; i++) {
        listOfNodes.push({ key: i + 1, next: null })
    }

    for (let i = 0; i < count; i++) {
        let randIndex = randFromTo(count)
        listOfNodes[i].next = listOfNodes[randIndex]
    }

    return listOfNodes
}

function randFromTo(max) {
    return Math.floor(Math.random() * max)
}


function makeOutput() {
    let output = ""
    for (const key of visited) {
        output += `${key} -> `
    }
    output += result[1]

    console.log(`\n\nCount of nodes: ${result[0]}`)
    console.log(`Node making a loop: ${result[1]}`)
    console.log(`\n${output}`)
}


