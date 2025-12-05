const User = require("../models/User")
const Role = require("../models/Role")
const bcrypt = require("bcryptjs")



class userController {
    async getRoles(req, res) {
        try {
            const roles = await Role.find()

            if (!roles) {
                return res.status(400).json({ message: "Roles not found" })
            }

            const rolesArr = roles.map((query) => query.value)

            console.log(rolesArr)
            res.status(200).json(rolesArr);
        }
        catch (e) {
            console.log("Rote /server/roles don't work")
            res.status(400).json({ message: "Server error", error: e.message });
        }
    }

    async getUsers(req, res) {
        try {
            const users = await User.find()
            if (!users) {
                return res.status(400).json({ message: "Users not found" })
            }

            const usersData = users.map((user) => {
                return { username: user.username, role: user.role, id: user._id }
            })

            res.status(200).json(usersData);
        }
        catch (e) {
            console.log("Rote /server/users don't work")
            res.status(400).json({ message: "Server error", error: e.message });
        }
    }

    async newUser(req, res) {
        try {
            const { username, password, role } = req.body
            const userRole = await Role.findOne({ value: role })

            if (!userRole) {
                return res.status(400).json({ message: "Failed to add user" })
            }
            const hashPassword = bcrypt.hashSync(`${password}`, 7);

            const newUser = await User.insertOne(new User({ username, password: hashPassword, role: userRole.value }))

            console.log(`User ${newUser.username} added`)
            res.status(200).json({ username: newUser.username, role: newUser.role, id: newUser._id });
        }
        catch (e) {
            console.log("Rote /server/user don't work")
            res.status(400).json({ message: "Server error", error: e.message });
        }
    }

    async editUser(req, res) {
        try {
            const id = req.params.id
            const { username, password, role } = req.body

            if (!id || !username || !password) {
                return res.status(400).json({ message: `User id and updated data are required` });
            }

            const userRole = await Role.findOne({ value: role })

            if (!userRole) {
                return res.status(400).json({ message: "Failed to add user" })
            }

            const hashPassword = bcrypt.hashSync(`${password}`, 7);
            await User.findByIdAndUpdate(id, { username, password: hashPassword, role: userRole.value })

            console.log(`User ${username} updated`)
            res.status(200).json({ username, role, id });
        }
        catch (e) {
            console.log("Rote /server/user/:id don't work")
            res.status(400).json({ message: "Server error", error: e.message });
        }
    }

    async deleteUser(req, res) {
        try {
            const id = req.params.id 

            if (!id) {
                return res.status(400).json({ message: `User id are required` });
            }

            const deletedUser = await User.findByIdAndDelete(id)

            console.log(`User ${deletedUser.username} deleted`)
            res.status(200).json({ username: deletedUser.username, role: deletedUser.role, id: deletedUser._id });
        }
        catch (e) {
            console.log("Rote /server/user/:id don't work")
            res.status(400).json({ message: "Server error", error: e.message });
        }
    }


}


module.exports = new userController()