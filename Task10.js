// task10: sort by count after groupping
// for the task9, sort by count.

function sortByCount(duplicateList) {
    let duplicateEntries = Object.entries(duplicateList)
    duplicateEntries.sort((a, b) => b[1] - a[1])
    console.log("\nSorted by count:")
    return Object.fromEntries(duplicateEntries)
}


module.exports = { sortByCount }