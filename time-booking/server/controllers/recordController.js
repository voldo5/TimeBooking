const Record = require("../models/Record")
const { formatRecord } = require("../utils/generateRecords")



class recordController {
    async getRecords(req, res) {
        try {
            let records = await Record.find()

            if (!records) {
                return res.status(400).json({ message: "Records not found" })
            }
            const recordsData = records.map(formatRecord)


            console.log("All records sent")
            res.status(200).json(recordsData);
        } catch (e) {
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

            const newRecordData = await Record.insertOne(newRecord)
            const newFormatedData = formatRecord(newRecordData)

            console.log(`Record added ${newFormatedData}`)
            res.status(200).json(newFormatedData);
        } catch (e) {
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

            await Record.findByIdAndUpdate(id, updatedRecord);

            console.log(`Record that was created by ${updatedRecord.createdBy} at ${updatedRecord.date} updated`)
            res.status(200).json(updatedRecord);
        } catch (e) {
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

            const deletedRecord = await Record.findByIdAndDelete(id)
            const newFormatedData = formatRecord(deletedRecord)

            console.log(`Record that was created by ${deletedRecord.createdBy} at ${deletedRecord.date} deleted`)
            res.status(200).json(newFormatedData);
        } catch (e) {
            console.log("Rote /server/record/id don't work")
            res.status(400).json({ message: "Server error", error: e.message });
        }
    }


    async deleteRecords(req, res) {
        try {
            const { project } = req.body

            if (!project) {
                return res.status(400).json({ message: `Project name is required` });
            }

            const deletedRecord = await Record.find({ project })
            await Record.deleteMany({ project })

            const newFormatedData = deletedRecord.map(formatRecord)

            console.log(`Records have been deleted, count: ${newFormatedData.length}`)
            res.status(200).json(newFormatedData);
        } catch (e) {
            console.log("Rote /server/records don't work")
            res.status(400).json({ message: "Server error", error: e.message });
        }
    }
}


module.exports = new recordController()  