function bubleSort(inArr) {
    let array = [...inArr]

    for (let i = 0; i < array.length; i++) {
        for (let j = 0; j < array.length - 1; j++) {
            if (array[j] > array[j + 1]) {

                [array[j], array[j + 1]] = [array[j + 1], array[j]]
                // let temp = array[j]
                // array[j] = array[j + 1]
                // array[j + 1] = temp
            }
        }
    }

    return array
}

// let array = [8, 7, 6, 1, 0, 9, 2, 15]
// let sortedArr = bubleSort(array)
// console.log(`Sorted Array: ${sortedArr}`)