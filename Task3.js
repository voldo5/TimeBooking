// --- Task3
// implement the following function:
// function getGCD(n1, n2)
// GCD - greatest common divisor
// example: n1=24, n2=48, GCD = 12

// function getLCM(arrayOfNumbers)
// LCM - least common multiple
// example: [3, 4, 6] LCM = 12

let n1 = 24,
    n2 = 48
let arr = [3, 4, 6]

console.log(`The greates common divisor of numbers ${n1} and ${n2} is: ${getGCD(n1, n2)}`)
console.log(`The least common multiple of numbers ${arr} is ${getLCM(arr)}`)

function getGCD(n1, n2) {
    let temp
    while (n1 !== 0) {
        temp = n1
        n1 = n2 % n1
        n2 = temp
    }
    return n2
}

function getLCM(arrayOfNumbers) {
    let LCM = 1
    for (let i = 0; i < arrayOfNumbers.length; i++) {
        LCM = (LCM * arrayOfNumbers[i]) / getGCD(LCM, arrayOfNumbers[i])
    }
    // return arrayOfNumbers.reduce((LCM, current) => (LCM * current) / getGCD(LCM, current))
    return LCM
}



// function getGCD(n1, n2) {
//     let arrayOfNumbers = []
//     arrayOfNumbers.push(n1, n2)
//     let greatestNumber = findGreatestNumber(arrayOfNumbers)

//     for (let i = Math.floor(greatestNumber / 2); i >= 1; i--) {
//         if (n1 % i === 0 && n2 % i === 0) {
//             return i
//         }
//     }
//     return 1
// }

// function getLCM(arrayOfNumbers) {
//     let greatestNumber = findGreatestNumber(arrayOfNumbers)
//     let multiple = greatestNumber
//     let temp = false

//     while (temp === false) {
//         for (const element of arrayOfNumbers) {
//             if (multiple % element !== 0) {
//                 multiple++
//                 temp = false
//                 break
//             }
//             temp = true
//         }
//     }
//     return multiple
// }

// function findGreatestNumber(arrayofNumbers) {
//     let max = 0
//     for (let i = 0; i < arrayofNumbers.length; i++) {
//         if (max < arrayofNumbers[i]) {
//             max = arrayofNumbers[i]
//         }
//     }
//     return max
// }

