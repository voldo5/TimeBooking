const User = require("../models/User")
const Role = require("../models/Role")
const Project = require("../models/Project")
const bcrypt = require("bcryptjs")

async function checkUserPermissions(req, res, action, userId = null) {
    const user = req.user

    if (user?.disabled) {
        return res.status(403).json({ message: "This account is disabled" })
    }

    if (action === "newUser" || action === "deleteUser") {
        if (user.role !== "Admin") {
            return res.status(403).json({ message: "Main admin access required" })
        }
        return
    }

    if (action === "editUser") {
        if (user.role === "Admin") {
            return
        }

        if (user.role === "ProjectAdmin" || user.role === "ProjectAdminDeputy") {
            const targetUser = await User.findById(userId).populate("role").select("-password")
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

            if (!targetUser.projectAdmin || !targetUser.projectAdmin.equals(adminId)) {
                console.log("User not managed by this ProjectAdmin")
                return res.status(403).json({ message: "User not in your team" })
            }

            if (req.body.username || req.body.password || req.body.role || req.body.deputyOf || req.body.projects || req.body.projectAdmin) {
                return res.status(403).json({ message: "Can only toggle disabled" })
            }
        }

        return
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
                const users = await User.find().populate("role deputyOf projects projectAdmin", "-password").select("-password")
                usersData = users.map(user => ({
                    id: user.id,
                    username: user.username,
                    role: user.role.value,
                    deputyOf: user.deputyOf?.username || null,
                    projects: user.projects || [],
                    projectAdmin: user.projectAdmin?.username || null,
                    disabled: user.disabled || false
                }))
            } else if (user.role === "ProjectAdmin" || user.role === "ProjectAdminDeputy") {
                let adminId = user.id

                if (user.role === "ProjectAdminDeputy") {
                    const deputyUser = await User.findById(user.id).select("deputyOf").select("-password")
                    if (deputyUser && deputyUser.deputyOf) {
                        adminId = deputyUser.deputyOf
                    }
                }

                const teamUsers = await User.find({ projectAdmin: adminId })
                    .populate("role deputyOf projects projectAdmin", "-password")
                    .select("-password")

                usersData = teamUsers.map(user => ({
                    id: user.id,
                    username: user.username,
                    role: user.role.value,
                    deputyOf: user.deputyOf?.username || null,
                    projects: user.projects || [],
                    projectAdmin: user.projectAdmin?.username || null,
                    disabled: user.disabled || false
                }))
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
            await checkUserPermissions(req, res, "newUser")

            const { username, password, role, deputyOf: deputyOfName, projectAdmin: projectAdminName } = req.body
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

            let projectAdminId = null
            if (role === "User" && projectAdminName) {
                const projectAdmin = await User.findOne({ username: projectAdminName }).select("_id")
                if (!projectAdmin) {
                    return res.status(400).json({ message: "ProjectAdmin not found" })
                }
                projectAdminId = projectAdmin._id
            }

            const hashPassword = bcrypt.hashSync(`${password}`, 7)

            const newUser = new User({
                username,
                password: hashPassword,
                role: userRole._id,
                deputyOf: deputyOfId,
                projectAdmin: projectAdminId,
            })
            await newUser.save()

            const populatedUser = await User.findById(newUser._id)
                .populate("role deputyOf projectAdmin", "-password")
                .select("-password")

            console.log(`User ${populatedUser.username} added`)
            res.status(200).json({
                id: populatedUser.id,
                username: populatedUser.username,
                role: populatedUser.role.value,
                deputyOf: populatedUser.deputyOf?.username || null,
                projects: populatedUser.projects || [],
                projectAdmin: populatedUser.projectAdmin?.username || null,
                disabled: populatedUser.disabled || false
            })
        }
        catch (e) {
            console.log("Route /server/user don't work")
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }

    async editUser(req, res) {
        try {
            const id = req.params.id
            const {
                username,
                password,
                role,
                deputyOf: deputyOfName,
                projectAdmin: projectAdminName,
                projects: projectsNames,
                disabled,
            } = req.body

            if (!id) {
                return res.status(400).json({ message: "User id is required" })
            }

            await checkUserPermissions(req, res, "editUser", id)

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

            if (password.trim()) {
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

            if (projectAdminName !== undefined) {

                if (projectAdminName) {
                    const projectAdmin = await User.findOne({ username: projectAdminName })
                    if (projectAdmin) {
                        updateData.projectAdmin = projectAdmin._id
                    }
                } else {
                    updateData.projectAdmin = null
                }
            }

            if (projectsNames) {
                const projectIds = await Project.find({ name: { $in: projectsNames } }, "_id")
                updateData.projects = projectIds.map(project => project._id)
            }

            const updatedUser = await User.findByIdAndUpdate(id, updateData, { new: true })
                .populate("role deputyOf projectAdmin", "-password")
                .select("-password")

            console.log(`User ${updatedUser.username} updated`)
            res.status(200).json({
                id: updatedUser.id,
                username: updatedUser.username,
                role: updatedUser.role.value,
                deputyOf: updatedUser.deputyOf?.username || null,
                projects: updatedUser.projects || [],
                projectAdmin: updatedUser.projectAdmin?.username || null,
                disabled: updatedUser.disabled || false
            })
        }
        catch (e) {
            console.log("Route /server/user/:id don't work", e)
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }


    async profile(req, res) {
        try {
            const { id, username, password } = req.body;

            if (!id) {
                return res.status(400).json({ message: "User ID is required" });
            }

            const updateData = {};


            if (username) {
                const existingUser = await User.findOne({ username, _id: { $ne: id } });
                if (existingUser) {
                    return res.status(400).json({ message: "Username already exists" });
                }
                updateData.username = username;
            }

            if (password && password.trim() !== "") {
                const bcrypt = require("bcryptjs");
                updateData.password = bcrypt.hashSync(password, 7);
            }

            const updatedUser = await User.findByIdAndUpdate(id, updateData, { new: true }).populate("role deputyOf projectAdmin", "-password").select("-password");

            if (!updatedUser) {
                return res.status(404).json({ message: "User not found" });
            }

            console.log(`User ${updatedUser.username} updated`)
            res.status(200).json({
                id: updatedUser.id,
                username: updatedUser.username,
                role: updatedUser.role.value,
                deputyOf: updatedUser.deputyOf?.username || null,
                projects: updatedUser.projects || [],
                projectAdmin: updatedUser.projectAdmin?.username || null,
                disabled: updatedUser.disabled || false
            })

        } catch (e) {
            console.log("Route /server/user/profile don't work");
            res.status(400).json({ message: "Server error", error: e.message });
        }
    }

    async deleteUser(req, res) {
        try {
            const id = req.params.id
            await checkUserPermissions(req, res, "deleteUser", id)

            if (!id) {
                return res.status(400).json({ message: `User id are required` })
            }

            const userToDelete = await User.findById(id).populate("role").select("-password")
            if (!userToDelete) {
                return res.status(404).json({ message: "User not found" })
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
                { projectAdmin: id },
                { $set: { projectAdmin: null } }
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