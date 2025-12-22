const Project = require("../models/Project")



class projectController {
    async getProjects(req, res) {
        try {
            const projects = await Project.find()
            if (!projects) {
                return res.status(400).json({ message: "Projects not found" })
            }

            const projectsArr = projects.map((query) => query.name)

            console.log("All projects sent")
            res.status(200).json(projectsArr)
        } catch (e) {
            console.log("Rote /server/projects don't work")
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }

    async newProject(req, res) {
        try {
            const newProject = req.body

            if (!newProject.name) {
                return res.status(400).json({ message: "Failed to add project" })
            }

            const existing = await Project.findOne({ name: newProject.name })
            if (existing) {
                return res.status(400).json({ message: "Project already exists" })
            }


            await Project.insertOne({ name: newProject.name })

            console.log(`Project added ${newProject.name}`)
            res.status(200).json(newProject)
        } catch (e) {
            console.log("Rote /server/project don't work")
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }

    async editProject(req, res) {
        try {
            const oldProjectName = req.params.name
            const updatedProject = req.body

            if (!oldProjectName || !updatedProject) {
                return res.status(400).json({ message: "Project name and updated data are required" })
            }

            await Project.findOneAndUpdate({ name: oldProjectName }, { name: updatedProject.name }, { new: true })

            console.log(`Project ${oldProjectName} updated`)
            res.status(200).json(updatedProject)
        } catch (e) {
            console.log("Rote /server/project/id don't work")
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }

    async deleteProject(req, res) {
        try {
            const projName = req.params.name

            if (!projName) {
                return res.status(400).json({ message: "Project name are required" })
            }

            const deleted = await Project.findOneAndDelete({ name: projName })

            console.log(`Record ${projName} deleted`)
            res.status(200).json(deleted)
        } catch (e) {
            console.log("Rote /server/project/id don't work")
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }
}

module.exports = new projectController()
