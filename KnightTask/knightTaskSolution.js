// const size = 7

// const startPoint = { x: 7, y: 7 }
// const endPoint = { x: 0, y: 0 }

// let knightWay = getKnightWay(startPoint, endPoint)
// knightWay !== null ? console.log(knightWay) : console.log(`The way not found`)



function getKnightWay(startPoint, endPoint) {
    let queue = []
    let visited = new Set()
    let parent = {};

    queue.push(startPoint)
    visited.add(getKey(startPoint));

    while (queue.length > 0) {
        let point = queue.shift()
        if (getKey(point) === getKey(endPoint)) {
            return reconstructPath(startPoint, endPoint, parent);
        }
        let res = calculateMoves(point)

        res.forEach(move => {
            let keysMove = getKey(move)
            if (!visited.has(keysMove)) {
                queue.push(move)
                visited.add(keysMove)
                parent[keysMove] = point;
            }

        });

    }
    return null

}


function calculateMoves(startPoint) {
    let nextMoves = []
    const moves = [[1, 2], [-1, -2], [1, -2], [-1, 2], [2, 1], [-2, -1], [2, -1], [-2, 1]]

    for (let i = 0; i < moves.length; i++) {

        let nextMove = {}
        nextMove.x = startPoint.x + moves[i][0]
        nextMove.y = startPoint.y + moves[i][1]

        if ((nextMove.x >= 0 && nextMove.y >= 0) && (nextMove.x <= size && nextMove.y <= size)) {
            nextMoves.push(nextMove)
        }

    }

    return nextMoves
}


function reconstructPath(startPoint, endPoint, parent) {
    let path = [];
    let current = endPoint;

    while (current && getKey(current) !== getKey(startPoint)) {
        path.push(current);
        current = parent[getKey(current)];
    }

    path.push(startPoint);
    return path.reverse();
}


function getKey(object) {
    return `${object.x},${object.y}`
}