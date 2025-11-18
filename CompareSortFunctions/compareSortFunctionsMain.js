let arrayLength = document.getElementById('lengthInput')
let repeatCount = document.getElementById('repeatInput')
let submitButton = document.getElementById('submitButton')
let resultDisplay = document.getElementById('resultDisplay')

let array = []
let binTree = new BinaryTree()

submitButton.onclick = function () {
    if (Number(repeatCount.value) <= 0 || Number(arrayLength.value) <= 0) {
        alert("Type only number greater than 0")
        return null
    }


    while (resultDisplay.childNodes.length) {
        resultDisplay.childNodes[0].remove()
    }

    let stdSortedArr = takeTimer(stdSort)
    let quickSortedArr = takeTimer(quickSort)
    let selectioSortedArr = takeTimer(selectionSort)
    let bubleSortedArr = takeTimer(bubleSort)

    let binarySortedArr = takeTimer(function (array) {
        binTree = new BinaryTree()
        for (let i = 0; i < array.length; i++) {
            binTree.addLeaf(binTree, array[i])
        }
        return binTree.getSortedArray(binTree.root)
    })

    // console.log("\n\n")
}

function GenerateListOfInt(size) {
    let newArray = new Set()
    while (newArray.size < size) {
        newArray.add(Math.floor(Math.random() * size * 10))
    }

    return [...newArray];
}


function takeTimer(func) {
    let resTime = 0

    for (let i = 0; i < repeatCount.value; i++) {
        let array = GenerateListOfInt(Number(arrayLength.value))
        let start = performance.now()
        let fav = func(array)
        let end = performance.now()
        resTime = resTime + (end - start)
    }

    let avgTime = (resTime / repeatCount.value).toFixed(2)

    let sortResult = document.createElement('div')
    sortResult.innerHTML = `${func.name || "binaryTreeSort"} took average for ${repeatCount.value} repeat: ${avgTime} ms`
    resultDisplay.append(sortResult)

    // console.log(`${func.name || "binaryTreeSort"} took average for ${repeatCount.value} repeat: ${avgTime} ms`)
    return avgTime
}