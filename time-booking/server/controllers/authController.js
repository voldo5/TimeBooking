const User = require("../models/User")
const bcrypt = require("bcryptjs")
const jwt = require('jsonwebtoken');

const secret = process.env.JWT_SECRET


function generateAccesToken(id, roles) {
    const payload = {
        id,
        roles
    }
    return jwt.sign(payload, secret, { expiresIn: "24h" })
}

class authController {
    async login(req, res) {
        try {
            const { username, password } = req.body
            const user = await User.findOne({ username: username })

            if (!user) {
                return res.status(400).json({ message: `User ${username} not found` })
            }
            const validPassword = bcrypt.compareSync(password, user.password);
            if (!validPassword) {
                return res.status(400).json({ message: `Wrong password` })
            }

            const token = generateAccesToken(user._id, user.role)
            console.log(`User Logged in: ${user.username}`)
            return res.json({ token, username: user.username, role: user.role, id: user._id })
        }
        catch (e) {
            console.log("Rote /server/login don't work")
            res.status(400).json({ message: "Server error", error: e.message });
        }
    }

    async logout(req, res) {
        try {

        }
        catch (e) {
            console.log("Rote /server/logout don't work")
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }

    async refresh(req, res) {
        try {

        }
        catch (e) {
            console.log("Rote /server/refresh don't work")
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }
}


module.exports = new authController()