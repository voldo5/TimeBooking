const User = require("../models/User")
const Role = require("../models/Role")
const Project = require("../models/Project")
const bcrypt = require("bcryptjs")

const { formatUser } = require("../utils/generateRecords")

async function checkUserPermissions(req, res, action, targetUserId = null) {
    const user = req.user

    if (user?.disabled) {
        return res.status(403).json({ message: "This account is disabled" })
    }

    if (action === "newUser" || action === "deleteUser") {
        if (user.role !== "Admin") {
            return res.status(403).json({ message: "Main admin access required" })
        }
        return true
    }

    if (action === "editUser") {
        if (user.role === "Admin") {
            if (targetUserId === user.id && req.body.disabled === true) {
                return res.status(403).json({ message: "Cannot disable yourself" });
            }
            return true
        }


        if (user.role === "ProjectAdmin" || user.role === "ProjectAdminDeputy") {
            const targetUser = await User.findById(targetUserId).populate("role projectAdmins", "value").select("-password")
            if (!targetUser) {
                return res.status(404).json({ message: "User not found" })
            }

            if (targetUser.role.value !== "User") {
                return res.status(403).json({ message: "Can only manage User roles" })
            }

            let adminId = user.id
            if (user.role === "ProjectAdminDeputy") {
                const deputyUser = await User.findById(user.id).select("deputyOf").select("-password")
                if (deputyUser && deputyUser.deputyOf) {
                    adminId = deputyUser.deputyOf
                }
            }

            if (!targetUser.projectAdmins?.some(projectadmin => projectadmin._id.equals(adminId))) {
                console.log("User not managed by this ProjectAdmin")
                return res.status(403).json({ message: "User not in your team" })
            }

            const {
                username,
                password,
                role,
                deputyOf,
                projects
            } = req.body

            const isChangingUsername = username && username !== targetUser.username
            const isChangingPassword = password && password.trim() !== ''
            const isChangingRole = role && role !== targetUser.role.value
            const isChangingDeputyOf = deputyOf !== undefined && deputyOf !== (targetUser.deputyOf?.username || '')
            const isChangingProjects = projects !== undefined

            if (isChangingUsername || isChangingPassword || isChangingRole || isChangingDeputyOf || isChangingProjects) {
                return res.status(403).json({
                    message: "ProjectAdmin can only edit 'disabled' and 'projectAdmins' fields"
                })
            }

            return true
        }
    }

    return res.status(403).json({ message: "Insufficient permissions" })
}

class userController {
    async getRoles(req, res) {
        try {
            const roles = await Role.find()

            if (!roles) {
                return res.status(400).json({ message: "Roles not found" })
            }

            const rolesArr = roles.map((role) => role.value)

            console.log(`Roles sent`)
            res.status(200).json(rolesArr)
        }
        catch (e) {
            console.log("Route /server/roles don't work")
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }

    async getUsers(req, res) {
        try {
            const user = req.user
            let usersData = []

            if (user.role === "Admin") {
                const users = await User.find().populate("role deputyOf projects projectAdmins", "-password").select("-password")
                usersData = users.map(user =>
                    formatUser(user)
                )
            } else if (user.role === "ProjectAdmin" || user.role === "ProjectAdminDeputy") {
                let adminId = user.id

                if (user.role === "ProjectAdminDeputy") {
                    const deputyUser = await User.findById(user.id).select("deputyOf").select("-password")
                    if (deputyUser && deputyUser.deputyOf) {
                        adminId = deputyUser.deputyOf
                    }
                }

                const teamUsers = await User.find({ projectAdmins: adminId }).populate("role deputyOf projects projectAdmins", "-password").select("-password")

                const allAdminsOfTeam = await User.distinct("projectAdmins", { _id: { $in: teamUsers.map(user => user._id) } })
                const adminUsers = await User.find({ _id: { $in: allAdminsOfTeam } }).populate("role deputyOf projects projectAdmins", "-password").select("-password")

                const allUsers = [...teamUsers, ...adminUsers]
                usersData = allUsers.map(user => formatUser(user))
            } else {
                usersData = []
            }

            console.log(`Users sent`)
            res.status(200).json(usersData)
        }
        catch (e) {
            console.log("Route /server/users don't work")
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }

    async newUser(req, res) {
        try {
            const permissionResult = await checkUserPermissions(req, res, "newUser")

            if (permissionResult !== true) {
                return
            }

            const { username, password, role, deputyOf: deputyOfName, projectAdmins: projectAdminNames } = req.body
            const userRole = await Role.findOne({ value: role })

            if (!userRole) {
                return res.status(400).json({ message: "Failed to find role" })
            }

            let deputyOfId = null
            if (role === "ProjectAdminDeputy" && deputyOfName) {
                const deputyUser = await User.findOne({ username: deputyOfName }).select("_id")
                if (!deputyUser) {
                    return res.status(400).json({ message: "DeputyOf not found" })
                }
                deputyOfId = deputyUser._id
            }

            let projectAdminsIds = []
            if (role === "User" && projectAdminNames) {
                const projectAdmins = await User.find({ username: { $in: projectAdminNames } }, "_id")
                projectAdminsIds = projectAdmins.map(projectadmin => projectadmin._id)
            }

            const hashPassword = bcrypt.hashSync(`${password}`, 7)

            const newUser = new User({
                username,
                password: hashPassword,
                role: userRole._id,
                deputyOf: deputyOfId,
                projectAdmins: projectAdminsIds,
            })
            await newUser.save()

            const populatedUser = await User.findById(newUser._id)
                .populate("role deputyOf projectAdmins", "-password")
                .select("-password")

            console.log(`User ${populatedUser.username} added`)
            res.status(200).json(formatUser(populatedUser))
        }
        catch (e) {
            console.log("Route /server/user don't work")
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }

    async editUser(req, res) {
        try {
            const id = req.params.id
            const user = req.user
            const {
                username,
                password,
                role,
                deputyOf: deputyOfName,
                projectAdmins: projectAdminNames,
                projects: projectsNames,
                disabled,
            } = req.body

            if (!id) {
                return res.status(400).json({ message: "User id is required" })
            }

            const permissionResult = await checkUserPermissions(req, res, "editUser", id)

            if (permissionResult !== true) {
                return
            }

            if ((user.role === "ProjectAdmin" || user.role === "ProjectAdminDeputy") && projectAdminNames !== undefined) {
                let adminId = user.id
                if (user.role === "ProjectAdminDeputy") {
                    const deputyUser = await User.findById(user.id).select("deputyOf")
                    adminId = deputyUser?.deputyOf || user.id
                }

                const targetUser = await User.findById(id).populate("projectAdmins")


                const currentAdminIds = targetUser.projectAdmins.map(projectadmin => projectadmin._id.toString())


                const newAdminDocs = await User.find({ username: { $in: projectAdminNames } }, "_id")
                const newAdminIds = newAdminDocs.map(user => user._id.toString())

                const addedAdmins = newAdminIds.filter(id => !currentAdminIds.includes(id))
                if (addedAdmins.length > 0) {
                    return res.status(403).json({
                        message: "ProjectAdmin cannot add new projectAdmins"
                    })
                }

                const removedAdmins = currentAdminIds.filter(id => !newAdminIds.includes(id))
                if (removedAdmins.length > 0) {
                    const removingOnlySelf = removedAdmins.length === 1 && removedAdmins[0] === adminId.toString()

                    if (!removingOnlySelf) {
                        return res.status(403).json({
                            message: "ProjectAdmin can only remove themselves from projectAdmins list"
                        })
                    }
                }
            }

            const currentUser = await User.findById(id).populate("role")
            if (!currentUser) {
                return res.status(404).json({ message: "User not found" })
            }

            const updateData = {}

            if (disabled !== undefined) {
                updateData.disabled = disabled
            }

            if (username) {
                updateData.username = username.trim()
            }

            if (password?.trim()) {
                updateData.password = bcrypt.hashSync(password, 7)
            }

            if (role) {
                const userRole = await Role.findOne({ value: role })
                if (userRole) updateData.role = userRole._id
            }

            if (deputyOfName !== undefined) {
                if (deputyOfName) {
                    const deputyUser = await User.findOne({ username: deputyOfName })
                    updateData.deputyOf = deputyUser?._id || null
                } else {
                    updateData.deputyOf = null
                }
            }

            if (projectAdminNames !== undefined) {
                await User.findByIdAndUpdate(id, { projectAdmins: [] })

                if (projectAdminNames && projectAdminNames.length > 0) {
                    const projectAdmins = await User.find({ username: { $in: projectAdminNames } }, "_id")
                    const adminIds = projectAdmins.map(projectadmin => projectadmin._id)
                    await User.findByIdAndUpdate(id, { $addToSet: { projectAdmins: { $each: adminIds } } })
                }
            }


            if (projectsNames) {
                const projectIds = await Project.find({ name: { $in: projectsNames } }, "_id")
                updateData.projects = projectIds.map(project => project._id)
            }

            const updatedUser = await User.findByIdAndUpdate(id, updateData, { new: true }).populate("role deputyOf projectAdmins", "-password").select("-password")

            console.log(`User ${updatedUser.username} updated`)
            res.status(200).json(formatUser(updatedUser))
        }
        catch (e) {
            console.log("Route /server/user/:id don't work", e)
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }

    async profile(req, res) {
        try {
            const { id, username, password } = req.body

            if (!id) {
                return res.status(400).json({ message: "User ID is required" })
            }

            const updateData = {}

            if (username) {
                const existingUser = await User.findOne({ username, _id: { $ne: id } })
                if (existingUser) {
                    return res.status(400).json({ message: "Username already exists" })
                }
                updateData.username = username
            }

            if (password && password.trim() !== "") {
                updateData.password = bcrypt.hashSync(password, 7)
            }

            const updatedUser = await User.findByIdAndUpdate(id, updateData, { new: true }).populate("role deputyOf projectAdmins", "-password").select("-password")

            if (!updatedUser) {
                return res.status(404).json({ message: "User not found" })
            }

            console.log(`User ${updatedUser.username} updated`)
            res.status(200).json(formatUser(updatedUser))

        } catch (e) {
            console.log("Route /server/user/profile don't work")
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }

    async deleteUser(req, res) {
        try {
            const user = req.user
            const id = req.params.id
            const permissionResult = await checkUserPermissions(req, res, "deleteUser", id)

            if (!id) {
                return res.status(400).json({ message: `User id are required` })
            }

            if (permissionResult !== true) {
                return
            }

            const userToDelete = await User.findById(id).populate("role").select("-password")
            if (!userToDelete) {
                return res.status(404).json({ message: "User not found" })
            }

            if (userToDelete._id === user.id) {
                return res.status(404).json({ message: "You cannot delete your own account" })
            }

            const userRecordCount = await Record.countDocuments({ createdBy: id })
            if (userRecords.length >= 1) {
                return res.status(400).json({
                    message: `Cannot delete user "${userToDelete.username}". This user has ${userRecordCount} record(s). Delete records first.` 
                })
            }

            await Project.updateMany(
                { projectAdmin: id },
                { $set: { projectAdmin: null } }
            )

            await User.updateMany(
                { deputyOf: id },
                { $set: { deputyOf: null } }
            )

            await User.updateMany(
                { projectAdmins: id },
                { $pull: { projectAdmins: id } }
            )

            const deletedUser = await User.findByIdAndDelete(id)

            console.log(`User ${deletedUser.username} deleted`)
            res.status(200).json({ username: userToDelete.username, role: userToDelete.role.value, id: userToDelete.id })
        }
        catch (e) {
            console.log("Route /server/user/:id don't work")
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }
}

module.exports = new userController()