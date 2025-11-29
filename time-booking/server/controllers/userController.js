const User = require("../models/User")
const Role = require("../models/Role")
const bcrypt = require("bcryptjs")




class userController {
    async getRoles(req, res) {
        try {
            const roles = await Role.find()
            let rolesArr
            if (roles?.length != 2) {
                const userRole = new Role({ value: "User" })
                const adminRole = new Role({ value: "Admin" })
                await userRole.save()
                await adminRole.save()
                rolesArr = (await Role.find()).map((query) => query.value)
            }
            else {
                rolesArr = roles.map((query) => query.value)
            }

            console.log(rolesArr)
            res.json(rolesArr);
        }
        catch (e) {
            console.log("Rote /auth/roles don't work")
            res.status(400).json({ message: "Server error", error: e.message });
        }
    }
    async getUsers(req, res) {
        try {
            let users = await User.find()
            if (!users) {
                return res.status(400).json({ message: "Userd not found" })
            }

            if (users.length === 0) {
                const userRole = await Role.findOne({ value: "Admin" })
                const hashPassword = bcrypt.hashSync(`123`, 7);
                const defaultUser = new User({ username: "Admin", password: hashPassword, role: userRole.value })
                await User.insertOne(defaultUser)
                users = await User.find()
            }

            const usersData = users.map((user) => {
                return { username: user.username, password: user.password, role: user.role, id: user._id }
            })

            console.log(users)
            res.json(usersData);
        }
        catch (e) {
            console.log("Rote /auth/users don't work")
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

            const newUser = new User({ username, password: hashPassword, role: userRole.value })

            console.log(newUser)
            await User.insertOne(newUser)

            console.log("User added")
            res.status(200).json({ message: "User added" });
        }
        catch (e) {
            console.log("Rote /auth/user don't work")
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
            const updatedUser = { username, password: hashPassword, role: userRole.value }
            await User.findByIdAndUpdate(id, updatedUser)

            console.log(`User ${username} updated`)
            res.status(200).json({ message: `User ${username} updated` });
        }
        catch (e) {
            console.log("Rote /auth/user/:id don't work")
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
            const oldUsername = deletedUser.username

            console.log(`User ${oldUsername} deleted`)
            res.status(200).json({ message: `User ${oldUsername} deleted` });
        }
        catch (e) {
            console.log("Rote /auth/user/:id don't work")
            res.status(400).json({ message: "Server error", error: e.message });
        }
    }


}


module.exports = new userController()