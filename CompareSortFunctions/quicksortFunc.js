function quickSort(array, lowest, highest) {
    if (highest > lowest) {
        let pivot = partition(array, lowest, highest)

        quickSort(array, lowest, pivot - 1)
        quickSort(array, pivot + 1, highest)

    }
    return array
}

function partition(array, lowest, highest) {
    let pivot = array[highest]
    let pointer = lowest - 1

    for (let i = lowest; i < highest; i++) {
        if (pivot >= array[i]) {
            pointer++
            [array[pointer], array[i]] = [array[i], array[pointer]]
        }
    }

    [array[pointer + 1], array[highest]] = [array[highest], array[pointer + 1]]

    return pointer + 1
}

let array = [8, 7, 6, 1, 0, 9, 2, 15]
console.log(`Unsorted Array: ${array}`)

let sortedArr = quickSort(array, 0, array.length - 1)
console.log(`Unsorted Array: ${sortedArr}`)