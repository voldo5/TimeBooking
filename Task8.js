
// --- task8
// For the result of the task seven:
// Group the Tasks by User and date and output the tasks in a list of the following structure:

// User: name1, last name1
// date1: 8h
// date2: 8h
// date3: 0h
// date4: 5h

// User: name1, last name1
// date1: 8h
// date2: 8h
// date3: 0h
// date4: 5h

// Remark: dates should be sorted.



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

    return listOfUsers
}

module.exports = { groupTheRecordsByUser }