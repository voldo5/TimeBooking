// --- task9
// You have to generate a random an array of the objects of the following structure, see example:
// {name: "John", id: 1}
// {name: "Mary", id: 2}
// {name: "John", id: 3}
// ...
// After that ouput the list of duplicates: name, how many is this name encountered in the list
// name  count
// John, 2,
// Mary, 1
// ....

const { sortByCount } = require('./Task10.js')



let count = Math.floor(Math.random() * 50)
let duplicateList = generateArrayofObjects(count)
console.log(duplicateList)

console.log(sortByCount(duplicateList))

function generateArrayofObjects(count) {
    const names = ["John", "Mary", "Alice", "Bob"];
    let array = []
    let duplicates = {}
    let name

    // for (let i = 1; i <= count; i++) {
    //     name  = i % 2 === 0 ? "Mary" : "John"
    //     array.push({ name, id: i })
    // }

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
    console.log(array)


    return duplicates
}



