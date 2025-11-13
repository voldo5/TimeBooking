import { projectNames, taskNames } from "@config/dataForRecords";
import { getRandomIntFromTo } from "@utils/generateRandomNumber";
import { getRandomDate, getTodayDateString } from "@utils/generateDate";
import { generateID } from "@utils/generateId";

export function generateRecord(username) {
    const todayStr = getTodayDateString();
    const todayDate = new Date(todayStr);
    const date = getRandomDate(todayDate, -50, 0);

    const project = projectNames[getRandomIntFromTo(0, projectNames.length - 1)];
    const task = taskNames[getRandomIntFromTo(0, taskNames.length - 1)];
    const effort = getRandomIntFromTo(1, 8);
    const recordId = generateID();
    const comment = `comment to record ${recordId}`;

    return {
        date,
        project,
        task,
        effort,
        createdBy: username,
        comment,
        recordId
    };
}

export function generateRecords(count, username) {
    const records = [];
    for (let i = 0; i < count; i++) {
        records.push(generateRecord(username));
    }
    return records;
}
