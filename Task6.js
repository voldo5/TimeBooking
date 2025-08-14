// Find 1st duplicate in array

// Find the first duplicate in array.
// Example: [1,0,-5, 6, 1, 0],
// expected result: 1.

let arr = [1, 0, -5, 6, 1, 0];
console.log(findDuplicate(arr))

function findDuplicate(array) {
    let originals = new Set()

    for (let i = 0; i < array.length; i++) {
        if (originals.has(array[i])) {
            return array[i]
        }
        originals.add(array[i])
    }

    return "There is no duplicate in this array"

    // let setOfArray = new Set(array)
    // if (array.length === setOfArray.size) {
    //     return "There is no duplicate in this array"
    // }

    // for (let i = 0; i < array.length; i++) {
    //     if (array.includes(array[i], [i + 1])) {
    //         return array[i]
    //     }
    // }
}