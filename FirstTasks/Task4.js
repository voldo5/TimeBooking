// --- Task4
// findSmallestNonExisting(arrayOfNumbers)
// You have an array of positive numbers.Find the smallest number, that is not contained in this array.

// let arrayOfNumbers = [1, 10, 2]
// let arrayOfNumbers = [5, 6, 3, 3, 3]
let arrayOfNumbers = [ 2, 3, 4, 5, 6]

console.log(`The smallest number, that is not contained in this ${arrayOfNumbers} array is: ${findSmallestNonExisting(arrayOfNumbers)}`)


function findSmallestNonExisting(arrayOfNumbers) {
    let i = 0
    let sortedArray = arrayOfNumbers.sort(compareFunction)

    for (; i < sortedArray.length; i++) {
        if (sortedArray[i] !== i + 1) {
            return i + 1
        }
    }

    return i + 1

    // while (true) {
    //     if (!arrayOfNumbers.includes(index)) {
    //         return index
    //     }
    //     index++
    // }
}

function compareFunction(a, b) {
    if (a > b) {
        return 1
    }
    return -1
}
