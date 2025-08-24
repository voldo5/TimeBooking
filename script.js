let inputValue = document.getElementById("taskInput")
let taskButton = document.getElementById("submitButton")
let taskCondition = document.getElementById("taskCondition")
let taskOutput = document.getElementById("taskOutput")

let taskListItems = document.getElementsByClassName("taskListItem")
let selectedTask = 0
let taskAnswer

const names = [
    "John Smith",
    "Emily Johnson",
    "Michael Brown",
    "Sarah Miller",
    "David Wilson",
    "Olivia Taylor",
    "James Anderson",
    "Sophia Martinez",
    "Daniel Thomas",
    "Isabella Moore"
];

const projects = [
    "AI Chatbot Development",
    "E-commerce Platform",
    "Mobile Banking App",
    "Social Media Analytics",
    "Fitness Tracker",
    "Online Learning Portal",
    "Smart Home Automation",
    "Food Delivery Service",
    "Blockchain Payment System",
    "Weather Forecasting Tool"
];

const tasks = [
    "Design UI mockups",
    "Implement authentication",
    "Create database schema",
    "Write API documentation",
    "Fix critical bugs",
    "Optimize performance",
    "Integrate payment gateway",
    "Set up CI/CD pipeline",
    "Conduct user testing",
    "Deploy to production"
];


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

        case 6:
            initialData = inputValue.value.split(',').map((number) => Number(number))
            taskAnswer = findDuplicate(initialData)
            taskOutput.innerHTML = taskAnswer
            break;


        case 7:
            initialData = inputValue.value.split(',').map((number) => Number(number))
            if (initialData.length !== 1) {
                taskAnswer = 'Please enter only 1 number for this task'
            } else {
                taskAnswer = generateArrayOfRecords(initialData[0])
            }
            taskOutput.innerHTML = taskAnswer.map(record => (`<br> ${record.user} - ${record.date} - ${record.proj} - ${record.task} - ${record.efforts} `))
            break;

        case 8:
            initialData = inputValue.value.split(',').map((number) => Number(number))
            if (initialData.length !== 1) {
                taskAnswer = 'Please enter only 1 number for this task'
            } else {
                taskAnswer = groupTheRecordsByUser(generateArrayOfRecords(initialData[0]))
                taskOutput.innerHTML = taskAnswer
            }

            break;

        case 9:
            initialData = inputValue.value.split(',').map((number) => Number(number))
            if (initialData.length !== 1) {
                taskAnswer = 'Please enter only 1 number for this task'
            } else {
                taskAnswer = makeFormatOutput(generateArrayofObjects(initialData[0]))
                taskOutput.innerHTML = taskAnswer
            }

            break;

        case 10:
            initialData = inputValue.value.split(',').map((number) => Number(number))
            if (initialData.length !== 1) {
                taskAnswer = 'Please enter only 1 number for this task'
            } else {
                taskAnswer = makeFormatOutput(sortByCount(generateArrayofObjects(initialData[0])))
                taskOutput.innerHTML = taskAnswer
            }

            break;

        default:
            break;
    }
}


let taskData = [
    "There is an array of integers. Find the maximum element having a negative brother. Element A has a negative brother B if A > 0 and -A == B. Implement the function with the following signature: function getMaxElmHavingNegBrother(arrOfInt) returns the element value. Example: var arr = [1, 5, 2, -3, -2, -5, 7, 9]. The maximum positive value having a negative brother is 5.\nExample input: 1,5,2,-3,-2,-5,7,9",
    "Find the next prime number. Write the function findNextPrime(n), where n is an integer input number. The function should return the smallest prime number greater than n. Write the function findPreviousPrime(n). The function should return the largest prime number less than n.\nExample input: 10",
    "Implement the following functions: getGCD(n1, n2) — GCD is the greatest common divisor. Example: n1 = 24, n2 = 48, GCD = 12. Implement getLCM(arrayOfNumbers) — LCM is the least common multiple. Example: [3, 4, 6], LCM = 12.\nExample input for GCD: 24,48\nExample input for LCM: 3,4,6",
    "Implement findSmallestNonExisting(arrayOfNumbers). You have an array of positive numbers. Find the smallest number that is not contained in this array.\nExample input: 1,2,3,5",
    "Write a function isAnagram(str1, str2). str1 is a string containing English letters. str2 is the same. str1 is an anagram of str2 if the letters of the string can be repositioned so that str1 becomes the same as str2. Examples: tok, kot → true; yellow, loelyw → true; ab, abc → false; xy, xv → false.\nExample input: tok,kot",
    "Find 1st duplicate in array. Example input: 1,0,-5, 6, 1, 0, expected result 1",
    `You have generate a random an array of the objects of the following structure, see example: {user: "John",date: "2025-01-01",  proj:"p1", task: "t1", efforts: 1} your html page: should let user enter the number of records to generate, and output the resulting records. Tip: to generate name use an array of popular first names, last names. The project names: just get a random selection of the project name from an array of some reasonable project names. The same for tasks. The same for users. Efforts: there should be generate a random number of spent hours from 0 to 8. Example input: 20`,
    `For the result of the task seven: Group the Tasks by User and date and output the tasks in a list of the following structure: Remark: dates should be sorted. Example input: 20`,
    `You have to generate a random an array of the objects of the following structure, see example: {name: "John", id: 1}. After that ouput the list of duplicates: name, how many is this name encountered in the list. Example input: 20`,
    `Sort by count after groupping // for the task9, sort by count. Example input: 20`,
]




function getMaxElmHavingNegBrother(arrOfInt) {
    let max = 0
    let brothers = new Set(arrOfInt)
    for (let i = 0; i < arrOfInt.length; i++) {
        if (brothers.has(arrOfInt[i] * -1) && arrOfInt[i] > max) {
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
        let qu = Math.sqrt(number)
        for (let i = 2; i < qu; i++) {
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
    let i = 0
    arrayOfNumbers.sort((a, b) => a - b)
    for (; i < sortedArray.length; i++) {
        if (sortedArray[i] !== i + 1) {
            return i + 1
        }
    }

    return i + 1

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
    let cmpFunc = (a, b) => a > b ? +1 : -1
    return string.toLowerCase().split('').sort(cmpFunc).join('')
}

function findDuplicate(array) {
    let originals = new Set()

    for (let i = 0; i < array.length; i++) {
        if (originals.has(array[i])) {
            return array[i]
        }
        originals.add(array[i])
    }

    return "There is no duplicate in this array"
}

function generateArrayOfRecords(count) {
    let arrayOfRecords = []
    for (let i = 0; i < count; i++) {
        arrayOfRecords.push({
            user: names[Math.floor(Math.random() * names.length)],
            date: randomDate(new Date(), new Date(2025, 11, 31)),
            proj: projects[Math.floor(Math.random() * projects.length)],
            task: tasks[Math.floor(Math.random() * tasks.length)],
            efforts: Math.floor(Math.random() * 9)
        })
    }
    return arrayOfRecords
}


function randomDate(start, end) {
    let date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
    return date.toISOString().split("T")[0];
}

function groupTheRecordsByUser(arrayOfRecords) {
    let listOfUsers = {}
    arrayOfRecords.sort((a, b) => new Date(a.date) - new Date(b.date))

    for (const record of arrayOfRecords) {
        if (!(record.user in listOfUsers)) {
            listOfUsers[record.user] = {}
        }
        if (!(record.date in listOfUsers[record.user])) {
            listOfUsers[record.user][record.date] = 0
        }

        listOfUsers[record.user][record.date] += record.efforts
    }

    let formatListOfUsers = ''
    for (const user in listOfUsers) {
        formatListOfUsers += `User: ${user}<br>`
        for (const record in listOfUsers[user]) {
            formatListOfUsers += `${record}: ${listOfUsers[user][record]}h;<br>`
        }
        formatListOfUsers += "<br>"
    }
    return formatListOfUsers
}

function generateArrayofObjects(count) {
    const names = ["John", "Mary", "Alice", "Bob"];
    let array = []
    let duplicates = {}
    let name

    for (let i = 1; i <= count; i++) {
        name = names[Math.floor(Math.random() * names.length)]
        array.push({ name, id: i })
    }

    for (const element of array) {
        if (!(element.name in duplicates)) {
            duplicates[element.name] = 0
        }
        duplicates[element.name] += 1
    }

    return duplicates
}


function sortByCount(duplicateList) {
    let duplicateEntries = Object.entries(duplicateList)
    duplicateEntries.sort((a, b) => b[1] - a[1])
    return Object.fromEntries(duplicateEntries)
}

function makeFormatOutput(duplicates) {
    let formatListOfUsers = `name  count<br>`
    for (const person in duplicates) {
        formatListOfUsers += `${person}, ${duplicates[person]};<br>`
    }
    return formatListOfUsers
}