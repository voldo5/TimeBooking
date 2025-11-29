const Record = require("../models/Record")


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

function getRandomIntFromTo(from, to) {
    var size = to - from + 1;
    return from + getRandomNumber(size);
}

function getRandomNumber(size) {
    return Math.floor(Math.random() * size);
}

function getRandomDate(dateBase, intFromToday1, intFromToday2) {
    let dateobj = new Date();
    let dateOffset = getRandomIntFromTo(intFromToday1, intFromToday2);
    dateobj.setDate(dateBase.getDate() + dateOffset);
    var month = (dateobj.getMonth() + 1).toString().padStart(2, "0");
    var day = dateobj.getDate().toString().padStart(2, "0");
    var year = dateobj.getFullYear();
    let str = `${year}-${month}-${day}`;
    return str;
}

function getTodayDateString() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
};

function getLocalDate(date) {
    var month = (date.getMonth() + 1).toString().padStart(2, "0");
    var day = date.getDate().toString().padStart(2, "0");
    var year = date.getFullYear();
    let str = `${year}-${month}-${day}`;
    return str;
}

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



class recordController {
    async getRecords(req, res) {
        try {
            let records = await Record.find()

            if (records.length === 0) {
                const defaultData = generateRecords(50, "Admin")

                await Record.insertMany(defaultData)
                records = await Record.find()
            }

            const recordsData = records.map((record) => {
                return {
                    id: record._id,
                    date: getLocalDate(record.date),
                    project: record.project,
                    task: record.task,
                    effort: record.effort,
                    comment: `comment to record ${record._id}`,
                    createdBy: record.createdBy,
                }
            })
            console.log("All records sent")
            res.json(recordsData);
        }
        catch (e) {
            console.log("Rote /auth/records don't work")
            res.status(400).json({ message: "Server error", error: e.message });
        }

    }

    async newRecord(req, res) {
        try {
            const newRecord = req.body
            if (!newRecord) {
                return res.status(400).json({ message: "Failed to add record" })
            }

            if (!newRecord.comment) {
                newRecord.comment = `comment to booking ${newRecord.id}`;
            }

            console.log(newRecord)
            await Record.insertOne(newRecord)


            console.log("Record added")
            res.status(200).json({ message: "Record added" });
        }
        catch (e) {
            console.log("Rote /auth/record' don't work") 
            res.status(400).json({ message: "Server error", error: e.message });
        }
    }

    async editRecord(req, res) {
        try {
            const id = req.params.id
            const updatedRecord = req.body

            if (!id || !updatedRecord) {
                return res.status(400).json({ message: `Record id and updated data are required` });
            }

            await Record.findByIdAndUpdate(id, updatedRecord)

            console.log(`Record that was created by ${updatedRecord.createdBy} at ${updatedRecord.date} updated`)
            res.status(200).json({ message: `Record that was created by ${updatedRecord.createdBy} at ${updatedRecord.date}  updated` });
        }
        catch (e) {
            console.log("Rote /auth/record/id don't work")
            res.status(400).json({ message: "Server error", error: e.message });
        }
    }

    async deleteRecord(req, res) {
        try {
            const id = req.params.id

            if (!id) {
                return res.status(400).json({ message: `Record id are required` });
            }

            const deletedUser = await Record.findByIdAndDelete(id)

            console.log(`Record that was created by ${deletedUser.createdBy} at ${deletedUser.date} deleted`)
            res.status(200).json({ message: `Record that was created by ${deletedUser.createdBy} at ${deletedUser.date}  deleted` });
        }
        catch (e) {
            console.log("Rote /auth/record/id don't work")
            res.status(400).json({ message: "Server error", error: e.message });
        }
    }


}


module.exports = new recordController()