const User = require("../models/User")
const tokenService = require("../service/tokenService")

const bcrypt = require("bcryptjs")


class authController {
    async login(req, res) {
        try {
            const { username, password } = req.body
            const user = await User.findOne({ username: username }).populate("role")

            if (user?.disabled) {
                return res.status(403).json({ message: "This account is disabled" })
            }

            if (!user) {
                return res.status(400).json({ message: `User ${username} not found` })
            }


            const isValidPassword = bcrypt.compareSync(password, user.password)
            if (!isValidPassword) {
                return res.status(400).json({ message: `Wrong password` })
            }

            const { accessToken, refreshToken } = tokenService.generateTokens({ id: user._id, role: user.role.value, disabled: user.disabled })
            await tokenService.saveToken(user._id, refreshToken)
            res.cookie('refreshToken', refreshToken, { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: true })

            console.log(`User Logged in: ${user.username}`)
            return res.status(200).json({ tokens: { accessToken, refreshToken }, username: user.username, role: user.role.value, id: user._id, disabled: user.disabled })
        }
        catch (e) {
            console.log("Route /server/login don't work")
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }

    async logout(req, res) {
        try {
            const { refreshToken } = req.cookies
            await tokenService.removeToken(refreshToken)
            res.clearCookie('refreshToken', refreshToken)

            console.log(`User logged out`)
            return res.status(200).json({ message: "User logged out" })
        }
        catch (e) {
            console.log("Route /server/logout don't work")
            res.status(400).json({ message: "Server error", error: e.message })
        }
    }

    async refresh(req, res) {
        try {
            const { refreshToken } = req.cookies
            console.log(refreshToken)
            const userData = await tokenService.refreshTokens(refreshToken)

            console.log(userData)
            if (!userData) {
                return res.status(401).json({ message: "Unauthorized" })
            }
            res.cookie('refreshToken', userData.tokens.refreshToken, { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: true })

            console.log(`Token refreshed`)
            return res.status(200).json(userData)
        }
        catch (e) {
            console.log("Route /server/refresh don't work")
            res.status(400).json({ message: "Server error", error: e.message }) 
        }
    }
}


module.exports = new authController()