function stdSort(inArr) {
    let array = [...inArr]
    let sortedArr = array.sort((a, b) => a - b)

    return sortedArr
}


// function CompareFunction(a, b) {
//     if (a > b) {
//         return 1
//     } else {
//         return -1
//     }
// }

// let array = [8, 7, 6, 1, 0, 9, 2, 15]
// let sortedArr = stdSort(array)
// console.log(`Sorted Array: ${sortedArr}`)