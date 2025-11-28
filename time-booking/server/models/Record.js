//   const todayStr = getTodayDateString();
//     const todayDate = new Date(todayStr);
//     const date = getRandomDate(todayDate, -50, 0);

//     const project = projectNames[getRandomIntFromTo(0, projectNames.length - 1)];
//     const task = taskNames[getRandomIntFromTo(0, taskNames.length - 1)];
//     const effort = getRandomIntFromTo(1, 8);
//     const recordId = generateID();
//     const comment = `comment to record ${recordId}`;

//     return {
//         date,
//         project,
//         task,
//         effort,
//         createdBy: username,
//         comment,
//         recordId
//     };

const { Schema, model } = require("mongoose")

const Record = new Schema({
    date: { type: Date, required: true },
    project: { type: String, required: true },
    task: { type: String, required: true },
    effort: { type: Number, required: true },
    createdBy: { type: String, required: true },
    comment: { type: String },
})

module.exports = model("Record", Record)