function selectionSort(inArr) {
    let arr1 = [...inArr];
    let resArr = [];
    getMinIdx = (arr, i, len) => {
        let min1i = i;
        for (let j = i + 1; j < len; j++) {
            if (arr[j] < arr[min1i]) {
                min1i = j;
            }
        }
        return min1i;
    }
    for (let i = 0; i < arr1.length; i++) {
        let minIdx = getMinIdx(arr1, i, arr1.length);
        resArr.push(arr1[minIdx]);
        if (i < minIdx) {
            arr1[minIdx] = arr1[i];
        }
    }
    return resArr;
}



// let array = [8, 7, 6, 1, 0, 9, 2, 15]
// let sortedArr = simpleSort(array)
// console.log(`Sorted Array: ${sortedArr}`)