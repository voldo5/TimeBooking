const Record = require("../models/Record")

class recordController {
    async getRecords(req, res) {
        try {
            const records = await Record.find()
            console.log(records)
            res.json(records);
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