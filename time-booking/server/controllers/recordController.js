const Record = require("../models/Record")
const Project = require("../models/Project")
const User = require("../models/User")
const { formatRecord } = require("../utils/generateRecords")

class recordController {
    async getRecords(req, res) {
        try {
            const user = req.user
            let records

            if (user.role === "Admin") {
                const allProjects = await Project.find({}).select('_id')
                const projectIds = allProjects.map(project => project._id)
                records = await Record.find({ project: { $in: projectIds } }).populate("project createdBy lastEditor", "-password").select("-password")
            } else if (user.role === "ProjectAdmin" || user.role === "ProjectAdminDeputy") {
                let adminId = user.id

                if (user.role === "ProjectAdminDeputy") {
                    const deputyUser = await User.findById(user.id).select("deputyOf")
                    if (!deputyUser || !deputyUser.deputyOf) {
                        return res.status(404).json({ message: "Deputy admin not found" })
                    }
                    adminId = deputyUser.deputyOf
                }

                const adminUser = await User.findById(adminId).select("projects")
                if (!adminUser) {
                    return res.status(404).json({ message: "Admin user not found" })
                }

                const projectIds = adminUser.projects || []
                records = await Record.find({ project: { $in: projectIds } }).populate("project createdBy lastEditor", "-password").select("-password")
            } else {
                records = await Record.find({ createdBy: user.id }).populate("project createdBy lastEditor", "-password").select("-password")
            }

            const recordsData = records.map(record => formatRecord(record))

            console.log("Records sent")
            res.status(200).json(recordsData)
        } catch (e) {
            console.log("Route /server/records don't work")
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }

    async newRecord(req, res) {
        try {
            const user = req.user
            const { date, project, task, effort, comment, createdBy } = req.body

            if (!date || !project || !task || !effort) {
                return res.status(400).json({ message: "Date, project, task, and effort are required" })
            }

            const projectDoc = await Project.findOne({ name: project }).populate("projectAdmin").select("-password")
            const createdByUser = await User.findOne({ username: createdBy })

            if (projectDoc.disabled) {
                return res.status(400).json({ message: "Project is disabled" })
            }

            let hasAccess = false

            if (user.role === "Admin") {
                hasAccess = true
            } else if (user.role === 'ProjectAdmin' || user.role === 'ProjectAdminDeputy') {
                let adminId = user.id

                if (user.role === 'ProjectAdminDeputy') {
                    const deputyUser = await User.findById(user.id).select("deputyOf").select("-password")
                    if (deputyUser && deputyUser.deputyOf) {
                        adminId = deputyUser.deputyOf
                    }
                }

                hasAccess = projectDoc.projectAdmin?._id?.equals(adminId)
            } else {
                const currentUser = await User.findById(user.id).populate('projectAdmins')
                const projectAdminId = projectDoc.projectAdmin?._id
                hasAccess = currentUser.projectAdmins?.some(projectadmin => projectadmin._id.equals(projectAdminId))
            }

            if (!hasAccess) {
                return res.status(403).json({ message: "Insufficient permissions for this project" })
            }

            const recordData = { date, project: projectDoc._id, task, effort, createdBy: createdByUser.id, comment }
            const record = new Record(recordData)
            await record.save()

            const populatedRecord = await Record.findById(record._id).populate("project createdBy lastEditor", "-password").select("-password")

            console.log(`Record added ${formatRecord(populatedRecord)}`)
            res.status(200).json(formatRecord(populatedRecord))
        } catch (e) {
            console.log("Route /server/record don't work")
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }

    async editRecord(req, res) {
        try {
            const user = req.user
            const id = req.params.id
            const { date, project: newProjectName, task, effort, comment, createdBy } = req.body

            if (!id) {
                return res.status(400).json({ message: `Record id and updated data are required` })
            }

            const record = await Record.findById(id).populate("project createdBy", "-password").select("-password")
            if (!record) {
                return res.status(404).json({ message: "Record not found" })
            }

            const newProjectDoc = await Project.findOne({ name: newProjectName }).populate("projectAdmin").select("-password")
            if (!newProjectDoc) {
                return res.status(404).json({ message: "Project not found" })
            }
            if (newProjectDoc.disabled) {
                return res.status(400).json({ message: "Project is disabled" })
            }

            const oldProjectId = record.project?._id
            const newProjectId = newProjectDoc._id
            if (oldProjectId && !oldProjectId.equals(newProjectId)) {
                const oldProjectDoc = await Project.findById(oldProjectId).select("disabled")
                if (oldProjectDoc?.disabled) {
                    return res.status(400).json({ message: "Old project is disabled, cannot edit record" })
                }
            }

            let hasAccess = false
            if (user.role === "Admin") {
                hasAccess = true
            } else if (user.role === "ProjectAdmin" || user.role === "ProjectAdminDeputy") {
                let adminId = user.id

                if (user.role === "ProjectAdminDeputy") {
                    const deputyUser = await User.findById(user.id).select("deputyOf")
                    if (deputyUser && deputyUser.deputyOf) {
                        adminId = deputyUser.deputyOf
                    }
                }

                hasAccess = newProjectDoc.projectAdmin?._id?.equals(adminId)
            } else {
                hasAccess = record.createdBy.equals(user.id)
            }

            if (!hasAccess) {
                return res.status(403).json({ message: "Insufficient permissions" })
            }

            const updateData = {
                date, task, effort, comment, project: newProjectId, lastEditor: user.id, lastModifiedDate: new Date()
            }
            const updatedRecord = await Record.findByIdAndUpdate(id, updateData, { new: true }).populate("project createdBy lastEditor", "-password").select("-password")

            console.log(`Record that was created by ${createdBy} at ${date} updated`)
            res.status(200).json(formatRecord(updatedRecord))
        } catch (e) {
            console.log("Route /server/record/id don't work")
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }

    async deleteRecord(req, res) {
        try {
            const user = req.user
            const id = req.params.id

            if (!id) {
                return res.status(400).json({ message: `Record id is required` })
            }

            const record = await Record.findById(id).populate("project createdBy", "-password").select("-password")
            if (!record) {
                return res.status(404).json({ message: "Record not found" })
            }

            const projectDoc = record.project

            let hasAccess = false

            if (user.role === "Admin") {
                hasAccess = true
            } else if (user.role === 'ProjectAdmin' || user.role === 'ProjectAdminDeputy') {
                let adminId = user.id

                if (user.role === 'ProjectAdminDeputy') {
                    const deputyUser = await User.findById(user.id).select("deputyOf")
                    if (deputyUser && deputyUser.deputyOf) {
                        adminId = deputyUser.deputyOf
                    }
                }

                hasAccess = projectDoc?.projectAdmin?._id?.equals(adminId)
            } else {
                hasAccess = record.createdBy.equals(user.id)
            }

            if (!hasAccess) {
                return res.status(403).json({ message: "Insufficient permissions" })
            }

            const deletedRecord = await Record.findByIdAndDelete(id).populate("project createdBy", "-password").select("-password")
            const newFormatedData = formatRecord(deletedRecord)

            console.log(`Record ${id} deleted`)
            res.status(200).json(newFormatedData)
        } catch (e) {
            console.log("Route /server/record/id don't work")
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }

    async deleteRecords(req, res) {
        try {
            const { project: projectName } = req.body
            const user = req.user

            if (!projectName) {
                return res.status(400).json({ message: `Project name is required` })
            }

            const projectDoc = await Project.findOne({ name: projectName }).populate("projectAdmin").select("-password")
            if (!projectDoc) {
                return res.status(404).json({ message: "Project not found" })
            }

            let hasAccess = false
            if (user.role === "Admin") {
                hasAccess = true
            } else if (user.role === "ProjectAdmin" || user.role === "ProjectAdminDeputy") {
                let adminId = user.id

                if (user.role === 'ProjectAdminDeputy') {
                    const deputyUser = await User.findById(user.id).select("deputyOf")
                    if (deputyUser && deputyUser.deputyOf) {
                        adminId = deputyUser.deputyOf
                    }
                }

                hasAccess = projectDoc?.projectAdmin?._id?.equals(adminId)
            } else {
                return res.status(403).json({ message: "Insufficient permissions" })
            }

            if (!hasAccess) {
                return res.status(403).json({ message: "Insufficient permissions" })
            }

            const deletedRecord = await Record.find({ project: projectDoc._id }).populate("project createdBy", "-password").select("-password")
            const newFormatedData = deletedRecord.map(formatRecord)

            await Record.deleteMany({ project: projectDoc._id })

            console.log(`Records have been deleted, count: ${newFormatedData.length}`)
            res.status(200).json(newFormatedData)
        } catch (e) {
            console.log("Route /server/records don't work")
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }
}

module.exports = new recordController()