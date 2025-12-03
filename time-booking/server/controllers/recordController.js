const Record = require("../models/Record")
const { getLocalDate } = require("../utils/generateDate")


class recordController {
    async getRecords(req, res) { 
        try {
            let records = await Record.find()

            if (!records) {
                return res.status(400).json({ message: "Records not found" })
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
            res.status(200).json(recordsData);
        }
        catch (e) {
            console.log("Rote /server/records don't work")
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
            console.log("Rote /server/record' don't work")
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
            console.log("Rote /server/record/id don't work")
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
            console.log("Rote /server/record/id don't work")
            res.status(400).json({ message: "Server error", error: e.message });
        }
    }
}


module.exports = new recordController()