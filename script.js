let inputValue = document.getElementById("taskInput")
let taskButton = document.getElementById("submitButton")
let taskCondition = document.getElementById("taskCondition")
let taskOutput = document.getElementById("taskOutput")

let taskListItems = document.getElementsByClassName("taskListItem")
let selectedTask = 0
let taskAnswer


for (let i = 0; i < taskListItems.length; i++) {
    taskListItems[i].addEventListener("click", () => {
        taskCondition.innerHTML = taskData[i]
        selectedTask = i + 1
    })
}

taskButton.onclick = function getInputValue() {
    let initialData

    switch (selectedTask) {
        case 1:
            initialData = inputValue.value.split(',').map((number) => Number(number))
            taskAnswer = getMaxElmHavingNegBrother(initialData)
            taskOutput.innerHTML = taskAnswer
            break;

        case 2:
            initialData = inputValue.value.split(',').map((number) => Number(number))
            if (initialData.length !== 1) {
                taskAnswer = 'Please enter only 1 number for this task'
            } else {
                taskAnswer = findPrime(initialData[0])
            }
            taskOutput.innerHTML = taskAnswer
            break;

        case 3:
            initialData = inputValue.value.split(',').map((number) => Number(number))
            if (initialData.length === 2) {
                taskAnswer = `The greatest common divisor of numbers is: ${getGCD(initialData[0], initialData[1])}`;
            } else if (initialData.length > 2) {
                taskAnswer = `The least common multiple of numbers is: ${getLCM(initialData)}`;
            } else {
                taskAnswer = "Please enter at least two numbers.";
            }
            taskOutput.innerHTML = taskAnswer;
            break;


        case 4:
            initialData = inputValue.value.split(',').map((number) => Number(number))
            taskAnswer = findSmallestNonExisting(initialData)
            taskOutput.innerHTML = taskAnswer
            break;

        case 5:
            initialData = inputValue.value.split(',')
            if (initialData.length !== 2) {
                taskAnswer = 'Please enter only 2 word for this task'
            } else {
                taskAnswer = isAnagram(initialData[0], initialData[1])
            }
            taskOutput.innerHTML = taskAnswer
            break;

        default:
            break;
    }

    // for (let i = 0; i < initialData.length; i++) {
    //     if (isNaN(Number(initialData[i]))) {
    //         alert("Type only numbers!!!")
    //         return
    //     }
    // }

}


let taskData = [
    "There is an array of integers. Find the maximum element having a negative brother. Element A has a negative brother B if A > 0 and -A == B. Implement the function with the following signature: function getMaxElmHavingNegBrother(arrOfInt) returns the element value. Example: var arr = [1, 5, 2, -3, -2, -5, 7, 9]. The maximum positive value having a negative brother is 5.\nExample input: 1,5,2,-3,-2,-5,7,9",
    "Find the next prime number. Write the function findNextPrime(n), where n is an integer input number. The function should return the smallest prime number greater than n. Write the function findPreviousPrime(n). The function should return the largest prime number less than n.\nExample input: 10",
    "Implement the following functions: getGCD(n1, n2) — GCD is the greatest common divisor. Example: n1 = 24, n2 = 48, GCD = 12. Implement getLCM(arrayOfNumbers) — LCM is the least common multiple. Example: [3, 4, 6], LCM = 12.\nExample input for GCD: 24,48\nExample input for LCM: 3,4,6",
    "Implement findSmallestNonExisting(arrayOfNumbers). You have an array of positive numbers. Find the smallest number that is not contained in this array.\nExample input: 1,2,3,5",
    "Write a function isAnagram(str1, str2). str1 is a string containing English letters. str2 is the same. str1 is an anagram of str2 if the letters of the string can be repositioned so that str1 becomes the same as str2. Examples: tok, kot → true; yellow, loelyw → true; ab, abc → false; xy, xv → false.\nExample input: tok,kot"
]




function getMaxElmHavingNegBrother(arrOfInt) {
    let max = 0
    for (let i = 0; i < arrOfInt.length; i++) {
        if (arrOfInt.includes(arrOfInt[i] * -1) && arrOfInt[i] > max) {
            max = arrOfInt[i]
        }
    }
    return `Max positive value having negative brother: ${max}`
}




function findPrime(number) {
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

    function isPrime(number) {
        if (number < 2) return false;
        for (let i = 2; i < number; i++) {
            if (number % i === 0) {
                return false
            }
        }
        return true
    }

    return `${findNextPrime(number)} and ${findPreviousPrime(number)}`
}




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

    return LCM
}


function findSmallestNonExisting(arrayOfNumbers) {
    let index = 1
    arrayOfNumbers.sort((a, b) => a - b)
    while (true) {
        if (!arrayOfNumbers.includes(index)) {
            return `The smallest number, that is not contained in this ${arrayOfNumbers} array is: ${index}`
        }
        index++
    }

}


function isAnagram(str1, str2) {
    str1 = str1.trim()
    str2 = str2.trim()

    if (str1.length !== str2.length) {
        return `${str1}, ${str2} -> ${false}`
    }
    str1 = sortString(str1)
    str2 = sortString(str2)

    return `${str1}, ${str2} -> ${str1 === str2}`
}

function sortString(string) {
    string = string.toLowerCase().split('')
    for (let i = 0; i < string.length; i++) {
        for (let j = 0; j < string.length; j++) {
            if (string[j] > string[j + 1]) {
                let temp = string[j]
                string[j] = string[j + 1]
                string[j + 1] = temp
            }
        }
    }
    return string.join('')
}