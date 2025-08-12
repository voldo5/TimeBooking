// --- Task1
// there is an array of integers
// find the maximum element having negative brother.
// el A has a negative brother B, if 
// A>0 and -A==B

// implement the function haveing the following signature

// function returns the element value.
// function getMaxElmHavingNegBrother(arrOfInt)
// example: var arr=[1, 5, 2, -3, -2, -5, 7, 9]
// max positive value having negative brother: 5

let arr = [1, 5, 2, -3, -2, -5, 7, 9]

function GenerateListOfInt(size) {
    let halfSize = size / 2;
    let lst1 = [];
    let lst2 = [];
    for (let i = 0; i < halfSize; i++) {
        lst1.push(-2 * (halfSize - i) + 1);
        lst2.push((i == 0) ? 1 : 2 * i);
    }
    lst1 = [...lst1, ...lst2];
    return lst1;
}

arr = GenerateListOfInt(100000)
let res = getMaxElmHavingNegBrother(arr);
console.log(`Max positive value having negative brother: ${res}`)

// function getMaxElmHavingNegBrother(arrOfInt) {
//     let max = 0
//     for (let i = 0; i < arrOfInt.length; i++) {
//         if (arrOfInt.includes(arrOfInt[i] * -1) && arrOfInt[i] > max) {
//             max = arrOfInt[i]
//         }
//     }
//     return max
// }


function getMaxElmHavingNegBrother(arrOfInt) {
    let max = 0
    let brothers = new Set(arrOfInt)
    for (let i = 0; i < arrOfInt.length; i++) {
        if (brothers.has(arrOfInt[i] * -1) && arrOfInt[i] > max) {
            max = arrOfInt[i]
        }
    }
    return max
}