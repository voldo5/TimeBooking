class PuzzleSolver {
    constructor(inputArray) {
        this.arr = inputArray
        this.goalArray = [1, 2, 3, 0, 4, 5, 6, 7, 8, 9]
        this.neighbors = [[1, 2],
        [0, 4],
        [0, 3, 5],
        [2, 4],
        [1, 3, 6],
        [2, 7],
        [4, 8],
        [5, 8, 9],
        [6, 7, 9],
        [7, 8],
        ]
    }

    findPath() {

        let isValid = this.isInputValid(this.arr)
        if (!isValid) {
            console.log(`Input is not valid!!!`)
            return null
        }

        console.log(`Input Array: ${this.arr}\n`)
        const visited = new Set()
        const queue = [
            { arr: this.arr.slice(), parent: null, move: null }
        ];
        let moves = null


        let queueIndex = 0;

        while (queueIndex < queue.length) {
            let node = queue[queueIndex];
            queueIndex++;
            let arrStr = node.arr.join(",")
            if (visited.has(arrStr)) {
                continue
            }
            visited.add(arrStr)

            if (this.checkArray(node.arr)) {
                moves = this.reconstructPath(node)
                return [moves, queue.length,]
            }

            let nullIndex = node.arr.indexOf(0)
            let swaps = this.swapElements(nullIndex, node.arr)

            for (let i = 0; i < swaps.length; i++) {
                let swapStr = swaps[i].arr.join(",");
                if (!visited.has(swapStr)) {
                    queue.push({
                        arr: swaps[i].arr,
                        parent: node,
                        move: swaps[i].move,
                    })
                }
            }
        }
        return "There are no solutions"
    }

    checkArray(arr) {
        for (let i = 0; i < this.goalArray.length; i++) {
            if (this.goalArray[i] !== arr[i]) {
                return false
            }
        }
        return true
    }

    swapElements(nullIndex, arr) {
        let swapResult = []
        let curNeighbors = this.neighbors[nullIndex]

        for (let i = 0; i < curNeighbors.length; i++) {
            let arrCopy = arr.slice()
            let neighborIdx = curNeighbors[i];
            [arrCopy[nullIndex], arrCopy[neighborIdx]] = [arrCopy[neighborIdx], arrCopy[nullIndex]];
            swapResult.push({ arr: arrCopy, move: arr[curNeighbors[i]] });
        }

        return swapResult
    }


    reconstructPath(node) {
        let moves = []
        while (node.parent !== null) {
            moves.unshift({ move: node.move, arr: node.arr })
            node = node.parent
        }

        for (let i = 0; i < moves.length; i++) {
            console.log(`Move: ${moves[i].move}, Array: ${moves[i].arr}`)
        }

        let moveValues = moves.map((value) => value.move)
        return moveValues
    }

    isInputValid(arr) {
        let originals = new Set()
        if (arr.length !== 10) {
            return false
        }

        for (let i = 0; i < arr.length; i++) {
            if (originals.has(arr[i])) {
                return false
            }
            originals.add(arr[i])
        }

        return true
    }
}


// let arr = [1, 2, 3, 4, 6, 5, 0, 7, 8, 9] //Example
let arr = [1, 2, 0, 4, 6, 5, 3, 7, 8, 9]

let inputArray = new PuzzleSolver(arr)

let resTime = 0
let start = performance.now()

let res = inputArray.findPath()

let end = performance.now()
resTime = resTime + (end - start)

console.log(res)
console.log(`${resTime.toFixed(2)}ms`)