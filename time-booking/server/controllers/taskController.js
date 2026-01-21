const Task = require("../models/Task")



class taskController {
    async getTasks(req, res) {
        try {
            const tasks = await Task.find()
            if (!tasks) {
                return res.status(400).json({ message: "Tasks not found" })
            }

            const tasksArr = tasks.map((query) => query.name)

            console.log("All tasks sent")
            res.status(200).json(tasksArr)
        } catch (e) {
            console.log("Route /server/tasks don't work")
            res.status(500).json({ message: "Server error", error: e.message })
        }
    }

    async newTask(req, res) {
        try {
            const newTask = req.body
            const user = req.user

            if (user?.disabled) {
                return res.status(403).json({ message: "This account is disabled" })
            }

            if (!newTask.name) {
                return res.status(400).json({ message: "Failed to add task" })
            }

            const existing = await Task.findOne({ name: newTask.name })
            if (existing) {
                return res.status(400).json({ message: "Task already exists" })
            }

            await Task.insertOne({ name: newTask.name })

            console.log(`Task added ${newTask.name}`)
            res.status(200).json(newTask)
        } catch (e) {
            console.log("Route /server/task don't work")
            res.status(500).json({ message: "Server error", error: e.message })
        }
    }

    async editTask(req, res) {
        try {
            const oldTaskName = req.params.name
            const updatedTask = req.body
            const user = req.user

            if (user?.disabled) {
                return res.status(403).json({ message: "This account is disabled" })
            }

            if (!oldTaskName || !updatedTask) {
                return res.status(400).json({ message: "Task name and updated data are required" })
            }

            await Task.findOneAndUpdate({ name: oldTaskName }, { name: updatedTask.name }, { new: true })

            console.log(`Task ${oldTaskName} updated`)
            res.status(200).json(updatedTask)
        } catch (e) {
            console.log("Route /server/task/id don't work")
            res.status(500).json({ message: "Server error", error: e.message })
        }
    }

    async deleteTask(req, res) {
        try {
            const taskName = req.params.name
            const user = req.user

            if (user?.disabled) {
                return res.status(403).json({ message: "This account is disabled" })
            }

            if (!taskName) {
                return res.status(400).json({ message: "Task name are required" })
            }

            const deleted = await Task.findOneAndDelete(taskName)

            console.log(`Task ${taskName} deleted`)
            res.status(200).json(deleted)
        } catch (e) {
            console.log("Route /server/task/id don't work")
            res.status(500).json({ message: "Server error", error: e.message })
        }
    }
}

module.exports = new taskController()
