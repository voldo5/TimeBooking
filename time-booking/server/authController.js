const User = require("./models/User")
const Role = require("./models/Role")

class authController {
    async register(req, res) {
        try {

        }
        catch (e) {
            console.log("Rote /auth/register don't work")
        }
    }

    async login(req, res) {
        try {

        }
        catch (e) {
            console.log("Rote /auth/login don't work")
        }
    }

    async getRoles(req, res) {
        try {
            console.log("Test query")
            const roles = await Role.find()
            const rolesArr = roles.map((query) => query.value)
            console.log(rolesArr)
            res.json(rolesArr);

            // const userRole = new Role({ value: "User" })
            // const adminRole = new Role({ value: "Admin" })
            // await userRole.save()
            // await adminRole.save()
            // res.json("Server work")
        }
        catch (e) {
            console.log("Rote /auth/roles don't work")
            res.status(400).json({ message: "Server error" });
        }
    }
}


module.exports = new authController()