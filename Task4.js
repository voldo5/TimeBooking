// --- Task4
// findSmallestNonExisting(arrayOfNumbers)
// You have an array of positive numbers.Find the smallest number, that is not contained in this array.

// let arrayOfNumbers = [1, 10, 2]
let arrayOfNumbers = [5, 6, 3, 3, 3]
// let arrayOfNumbers = [1, 2, 3, 4, 5, 6]

console.log(`The smallest number, that is not contained in this ${arrayOfNumbers} array is: ${findSmallestNonExisting(arrayOfNumbers)}`)


function findSmallestNonExisting(arrayOfNumbers) {
    let index = 1
    arrayOfNumbers.sort((a, b) => a - b)
    while (true) {
        if (!arrayOfNumbers.includes(index)) {
            return index
        }
        index++
    }

}
