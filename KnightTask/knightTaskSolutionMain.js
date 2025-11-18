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
    if (Number(input.value) < 4 || Number(input.value) > 30) {
        alert("Please type number from 4 to 30")
    } else {
        resetAllParam()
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
    chessBoard.style.border = "1px solid black"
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
        let startImg = document.createElement("div")
        startImg.className = "startImg bgImg"
        startPoint = { x: column, y: row }
        event.target.append(knightImg)
        event.target.append(startImg)

    } else if (startPoint && !endPoint) {
        let endImg = document.createElement("div")
        endImg.className = "endImg bgImg"
        endPoint = { x: column, y: row }
        event.target.append(endImg)
        taskCondition.innerHTML = `Size: ${size}, Start point: (${startPoint.x + 1}; ${startPoint.y + 1}), End point: (${endPoint.x + 1}; ${endPoint.y + 1})`
        knightPath = getKnightWay(startPoint, endPoint)
        putCrosses()
        animateKnight(knightPath, size);
        taskResult.innerHTML = makeOutput(knightPath)
    }
    else {
        resetAllParam()
    }
}

function resetAllParam() {
    taskCondition.innerHTML = ``
    let endImg = document.querySelector('.endImg')
    let startImg = document.querySelector('.startImg')
    let knightImg = document.querySelector('.knightImg')
    endImg?.remove()
    startImg?.remove()
    knightImg?.remove()
    startPoint = null
    endPoint = null
    let allCrosses = document.querySelectorAll('.crossImg')
    for (let i = 0; i < allCrosses.length; i++) {
        allCrosses[i].remove();
    }
    // deleteCrosses()
    taskCondition.innerHTML = "Choose start point and end point by clicking on the chessboard cell"
    taskResult.innerHTML = ''
}

// function deleteCrosses() {
//     let allCrosses = document.querySelectorAll('.crossImg')
//     for (let i = 0; i < allCrosses.length; i++) {
//         allCrosses[i].remove();
//     }
// }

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
    return (`The shortes knight path is: ` + resultString)
}

function animateKnight(path, size) {
    if (!path || path.length < 2) return;

    let knightImg = document.querySelector('.knightImg');
    if (!knightImg) return;

    let allChessBoardCells = document.querySelectorAll('.chessBoardCell');

    function getIndex(x, y) {
        return (size - 1 - y) * size + x;
    }

    moveAlong(path)

    function moveAlong(route) {
        let i = 0;

        function moveStep() {
            if (i >= route.length - 1) {
                return;
            }

            let from = route[i];
            let to = route[i + 1];

            let fromCell = allChessBoardCells[getIndex(from.x, from.y)];
            let toCell = allChessBoardCells[getIndex(to.x, to.y)];

            let fromRect = fromCell.getBoundingClientRect();
            let toRect = toCell.getBoundingClientRect();

            let dx = toRect.left - fromRect.left;
            let dy = toRect.top - fromRect.top;

            knightImg.style.transition = "transform 0.5s linear";
            knightImg.style.transform = `translate(${dx}px, 0px)`;

            setTimeout(() => {
                knightImg.style.transition = "transform 0.5s linear";
                knightImg.style.transform = `translate(${dx}px, ${dy}px)`;

                setTimeout(() => {
                    if (startPoint == null || endPoint == null) {
                        return;
                    }
                    toCell.appendChild(knightImg);
                    knightImg.style.transition = "none";
                    knightImg.style.transform = "none";

                    i++;
                    moveStep();
                }, 500);
            }, 500);
        }

        moveStep();
    }

}