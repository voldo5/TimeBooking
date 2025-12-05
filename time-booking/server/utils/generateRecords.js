const { getTodayDateString, getRandomDate, getLocalDate } = require("./generateDate")
const { getRandomIntFromTo } = require("./generateRandomNumber")

const projectNames = [
    "General-Activities",
    "Timebooking Prj",
    "Database-connect",
    "GitHub Mastering",
];


const taskNames = [
    "Learn Js",
    "Learn Html",
    "Learn Css",
    "Gui design",
    "Coding Tasks",
    "Communication",
];


function generateRecord(username) {
    const todayStr = getTodayDateString();
    const todayDate = new Date(todayStr);
    const date = getRandomDate(todayDate, -50, 0);

    const project = projectNames[getRandomIntFromTo(0, projectNames.length - 1)];
    const task = taskNames[getRandomIntFromTo(0, taskNames.length - 1)];
    const effort = getRandomIntFromTo(1, 8);
    const comment = ``;

    return {
        date,
        project,
        task,
        effort,
        createdBy: username,
        comment,
    };
}

function generateRecords(count, username) {
    const records = [];
    for (let i = 0; i < count; i++) {
        records.push(generateRecord(username));
    }
    return records;
}

function formatRecord(record) {
    const comment = record.comment ? record.comment : `comment to record ${record._id}`

    console.log(comment)
    return {
        id: record._id,
        date: getLocalDate(record.date),
        project: record.project,
        task: record.task,
        effort: record.effort,
        comment,
        createdBy: record.createdBy,
    }
}

module.exports = {
    generateRecords,
    formatRecord,
}