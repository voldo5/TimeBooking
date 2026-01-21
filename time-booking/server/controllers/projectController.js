const Project = require("../models/Project")
const Record = require("../models/Record")
const User = require("../models/User")


class projectController {
    async getProjects(req, res) {
        try {
            const user = req.user
            let projects

            if (user.role === "Admin") {
                projects = await Project.find().populate("projectAdmin createdBy", "-password").select("-password")
            } else if (user.role === "ProjectAdmin" || user.role === "ProjectAdminDeputy") {
                let adminId = user.id

                if (user.role === "ProjectAdminDeputy") {
                    const deputyUser = await User.findById(user.id).select("deputyOf")
                    if (!deputyUser || !deputyUser.deputyOf) {
                        return res.status(404).json({ message: "Deputy admin not found" })
                    }
                    adminId = deputyUser.deputyOf
                }

                const adminUser = await User.findById(adminId).populate("projects").select("-password")
                if (!adminUser) {
                    return res.status(404).json({ message: "Admin user not found" })
                }

                projects = adminUser.projects || []
            } else {
                const currentUser = await User.findById(user.id).populate({
                    path: 'projectAdmin',
                    populate: { path: 'projects' }
                }).select("-password")

                projects = currentUser?.projectAdmin?.projects || []
            }

            console.log("All projects sent")
            res.status(200).json(projects)
        } catch (e) {
            console.log("Route /server/projects don't work")
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }

    async newProject(req, res) {
        try {
            const user = req.user
            const { name, projectAdmin, disabled } = req.body

            if (user?.disabled) {
                return res.status(403).json({ message: "This account is disabled" })
            }

            if (!name?.trim()) {
                return res.status(400).json({ message: "Project name is required" })
            }

            const existing = await Project.findOne({ name })
            if (existing) {
                return res.status(400).json({ message: "Project already exists" })
            }

            if (user.role !== "Admin" && user.role !== "ProjectAdmin" && user.role !== "ProjectAdminDeputy") {
                return res.status(403).json({ message: "Insufficient permissions" })
            }

            let newProjectAdminId = null;
            if (projectAdmin?.trim()) {
                const newAdmin = await User.findOne({ username: projectAdmin })
                if (!newAdmin) {
                    return res.status(404).json({ message: "Project Admin not found" })
                }
                newProjectAdminId = newAdmin._id
            }

            let projectData = { name, createdBy: user.id, projectAdmin: newProjectAdminId, disabled: disabled || false }

            const project = new Project(projectData)
            await project.save()

            if (newProjectAdminId) {
                await User.findByIdAndUpdate(newProjectAdminId, {
                    $push: { projects: project._id }
                })
            }

            const populatedProject = await Project.findById(project._id).populate("projectAdmin createdBy", "-password").select("-password")

            console.log(`Project added ${name}`)
            res.status(200).json(populatedProject)
        } catch (e) {
            console.log("Route /server/project don't work")
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }

    async editProject(req, res) {
        try {
            const user = req.user
            const projectId = req.params.id

            if (user?.disabled) {
                return res.status(403).json({ message: "This account is disabled" })
            }

            const { name, disabled, projectAdmin: newProjectAdminName } = req.body

            const project = await Project.findById(projectId).populate("projectAdmin").select("-password")
            if (!project) {
                return res.status(404).json({ message: "Project not found" })
            }

            let hasAccess = false

            if (user.role === 'Admin') {
                hasAccess = true
            } else if (user.role === 'ProjectAdmin' || user.role === 'ProjectAdminDeputy') {
                let adminId = user.id

                if (user.role === 'ProjectAdminDeputy') {
                    const deputyUser = await User.findById(user.id).select("deputyOf")
                    if (deputyUser && deputyUser.deputyOf) {
                        adminId = deputyUser.deputyOf
                    }
                }

                hasAccess = project.projectAdmin?._id?.equals(adminId)
            }

            if (!hasAccess) {
                return res.status(403).json({ message: "Insufficient permissions" })
            }

            const updateData = {}

            if (name?.trim()) {
                updateData.name = name.trim()
            }

            if (disabled !== undefined) {
                updateData.disabled = disabled
            }

            if (newProjectAdminName !== undefined) {
                if (user.role !== "Admin") {
                    return res.status(403).json({ message: "Admin only" })
                }

                let newProjectAdminId = null
                if (newProjectAdminName) {
                    const newAdmin = await User.findOne({ username: newProjectAdminName })
                    if (!newAdmin) {
                        return res.status(404).json({ message: "Project Admin not found" })
                    }
                    newProjectAdminId = newAdmin._id
                }

                const currentAdminId = project.projectAdmin?._id?.toString()
                const newAdminIdStr = newProjectAdminId?.toString()

                if (currentAdminId !== newAdminIdStr) {
                    if (project.projectAdmin?._id) {
                        await User.findByIdAndUpdate(project.projectAdmin._id, {
                            $pull: { projects: project._id }
                        })
                    }
                    if (newProjectAdminId) {
                        await User.findByIdAndUpdate(newProjectAdminId, {
                            $addToSet: { projects: project._id }
                        })
                    }

                    updateData.projectAdmin = newProjectAdminId
                }
            }

            const updatedProject = await Project.findByIdAndUpdate(projectId, updateData, { new: true }).populate("projectAdmin createdBy", "-password").select("-password")

            console.log(`Project ${updatedProject.name} updated`)
            res.status(200).json(updatedProject)
        } catch (e) {
            console.log("Route /server/project/id don't work")
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }

    async deleteProject(req, res) {
        try {
            const user = req.user
            const projId = req.params.id

            if (user?.disabled) {
                return res.status(403).json({ message: "This account is disabled" })
            }

            if (!projId) {
                return res.status(400).json({ message: "Project id required" })
            }

            const project = await Project.findById(projId).populate('projectAdmin').select("-password")

            if (!project) {
                return res.status(404).json({ message: "Project not found" })
            }

            let hasAccess = false

            if (user.role === 'Admin') {
                hasAccess = true
            } else if (user.role === 'ProjectAdmin' || user.role === 'ProjectAdminDeputy') {
                let adminId = user.id

                if (user.role === "ProjectAdminDeputy") {
                    const deputyUser = await User.findById(user.id).select("deputyOf")
                    if (deputyUser && deputyUser.deputyOf) {
                        adminId = deputyUser.deputyOf
                    }
                }

                hasAccess = project.projectAdmin?._id?.equals(adminId)
            }

            if (!hasAccess) {
                return res.status(403).json({ message: "Insufficient permissions" })
            }


            const recordsCount = await Record.countDocuments({ project: projId })
            if (recordsCount > 0) {
                return res.status(400).json({ message: "Cannot delete project with existing records" })
            }

            const deleted = await Project.findByIdAndDelete(projId)

            if (project.projectAdmin?._id) {
                await User.findByIdAndUpdate(project.projectAdmin._id, { $pull: { projects: projId } })
            }

            console.log(`Project ${project.name} deleted`)
            res.status(200).json(deleted)
        } catch (e) {
            console.log("Route /server/project/id don't work")
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }
}

module.exports = new projectController()