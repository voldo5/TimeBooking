// --- Task2
// - find next prime:
// write the function findNextPrime(n)
// n - integer input number
// function should return: the smallest prime number > n

// - findPreviousPrime(n)
// function should return: the largest prime number < n

let n = 92
console.log(`\nInput number is: ${n}`)
console.log(findNextPrime(n))
console.log(findPreviousPrime(n))


function isPrime(number) {
    if (number < 2) return false;
    let qu = Math.sqrt(number)
    for (let i = 2; i < qu; i++) {
        if (number % i === 0) {
            return false
        }
    }
    return true
}

function findNextPrime(number) {
    while (true) {
        if (isPrime(number + 1)) {
            return `Next smallest prime number is: ${number + 1}`
        }
        number++
    }
}

function findPreviousPrime(number) {
    for (let i = number - 1; i >= 2; i--) {
        if (isPrime(i)) {
            return `Previous largest prime number is: ${i}`
        }
    }
    return "Previous largest prime number not found"
}