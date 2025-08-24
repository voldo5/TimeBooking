let button = document.getElementById("submitButton")
let input = document.getElementById("taskInput")
let chessBoard = document.querySelector(".chessBoard")

let taskCondition = document.getElementById('taskCondition')
let taskResult = document.getElementById('taskResult')
let knightPath = ''

let startPoint = null
let endPoint = null
let size


button.addEventListener("click", () => {
    if (Number(input.value) < 3) {
        alert("Please type number 4 or more")
    } else {
        size = input.value
        createChessBoard(size)
    }
})



function createChessBoard(size) {
    let chessBoardRowCollection = document.querySelectorAll('.chessBoardRow')
    if (chessBoardRowCollection) {
        chessBoardRowCollection.forEach(row => {
            row.remove()
        });
    }

    for (let i = 0; i < size; i++) {
        let chessBoardRow = document.createElement('div')
        chessBoardRow.className = "chessBoardRow"
        chessBoard.prepend(chessBoardRow)
        for (let j = 0; j < size; j++) {
            let chessBoardCell = document.createElement('div')
            chessBoardCell.className = "chessBoardCell"
            chessBoardCell.addEventListener('click', () => getPoint(j, i))
            chessBoardRow.append(chessBoardCell)
        }
    }

    taskCondition.innerHTML = "Choose start point and end point by clicking on the chessboard cell"

}

function getPoint(column, row) {
    if (!startPoint && !endPoint) {
        let knightImg = document.createElement("div")
        knightImg.className = "knightImg bgImg"
        startPoint = { x: column, y: row }
        event.target.append(knightImg)

    } else if (startPoint && !endPoint) {
        let endImg = document.createElement("div")
        endImg.className = "endImg bgImg"
        endPoint = { x: column, y: row }
        event.target.append(endImg)
        taskCondition.innerHTML = `Size: ${size}, Start point: (${startPoint.x + 1}; ${startPoint.y + 1}), End point: (${endPoint.x + 1}; ${endPoint.y + 1})`
        knightPath = getKnightWay(startPoint, endPoint)
        putCrosses()

        taskResult.innerHTML = makeOutput(knightPath)
    }
    else {
        taskCondition.innerHTML = ``
        let endImg = document.querySelector('.endImg')
        let knightImg = document.querySelector('.knightImg')
        endImg.remove()
        knightImg.remove()
        startPoint = null
        endPoint = null
        deleteCrosses()
        taskCondition.innerHTML = "Choose start point and end point by clicking on the chessboard cell"
        taskResult.innerHTML = ''
    }
}

function deleteCrosses() {
    let allCrosses = document.querySelectorAll('.crossImg')
    for (let i = 0; i < allCrosses.length; i++) {
        allCrosses[i].remove();
    }
}

function putCrosses() {
    let allChessBoardCells = document.querySelectorAll('.chessBoardCell')
    for (let i = 1; i < knightPath.length - 1; i++) {
        // let crossIndex = ((size * (size - (knightPath[i].y + 1))) + (knightPath[i].x + 1)) - 1
        let crossIndex = (size - 1 - knightPath[i].y) * size + knightPath[i].x;
        let crossImg = document.createElement('div')
        crossImg.classList.add('crossImg', 'bgImg')
        allChessBoardCells[crossIndex].append(crossImg)
    }
}

function makeOutput(path) {
    if (!path) {
        return "The way not found or something wrong"
    }

    let resultString = ''
    for (let i = 0; i < path.length; i++) {
        resultString += (`(${path[i].x + 1}; ${path[i].y + 1}) `)
    }
    return (`The shortes knight path  is: ` + resultString)
}
