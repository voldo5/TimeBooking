const { getTodayDateString, getRandomDate, getLocalDate } = require("./generateDate")
const { getRandomIntFromTo } = require("./generateRandomNumber")


function generateRecord(createdById, projectIds, taskNames) {
    const todayStr = getTodayDateString();
    const todayDate = new Date(todayStr);
    const date = getRandomDate(todayDate, -100, 0);

    const project = projectIds[getRandomIntFromTo(0, projectIds.length - 1)];
    const task = taskNames[getRandomIntFromTo(0, taskNames.length - 1)];
    const effort = getRandomIntFromTo(1, 8);
    const comment = "";

    return {
        date,
        project,
        task,
        effort,
        createdBy: createdById,
        comment,
    };
}

function generateRecords(count, createdById, projectIds, taskNames) {
    const records = [];
    for (let i = 0; i < count; i++) {
        records.push(generateRecord(createdById, projectIds, taskNames));
    }
    return records;
}

function formatRecord(record) {
    const comment = record.comment ? record.comment : `comment to record ${record._id}`

    return {
        id: record._id,
        date: getLocalDate(record.date),
        project: record.project.name,
        task: record.task,
        effort: record.effort,
        comment,
        createdBy: record.createdBy.username,
    }
}

module.exports = {
    generateRecords,
    formatRecord,
}