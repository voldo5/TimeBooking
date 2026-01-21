const jwt = require('jsonwebtoken');
const Token = require("../models/Token")
const User = require("../models/User")

const accessSecret = process.env.JWT_ACCESS_SECRET
const refreshSecret = process.env.JWT_REFRESH_SECRET

class TokenService {
    generateTokens(payload) {
        const accessToken = jwt.sign(payload, accessSecret, { expiresIn: "1h" })
        const refreshToken = jwt.sign(payload, refreshSecret, { expiresIn: "30d" })

        return {
            accessToken,
            refreshToken
        }
    }

    validateAccessToken(token) {
        try {
            const userData = jwt.verify(token, accessSecret)
            return userData
        }
        catch (e) {
            return null
        }
    }

    validateRefreshToken(token) {
        try {
            const userData = jwt.verify(token, refreshSecret)
            return userData
        }
        catch (e) {
            return null
        }
    }
    async saveToken(userId, refreshToken) {
        const tokenData = await Token.findOne({ user: userId })
        if (tokenData) {
            tokenData.refreshToken = refreshToken
            return tokenData.save()
        }

        const token = await Token.create({ user: userId, refreshToken })
        return token
    }

    async removeToken(refreshToken) {
        const tokenData = await Token.deleteOne({ refreshToken })
        return tokenData
    }

    async findToken(refreshToken) {
        const tokenData = await Token.findOne({ refreshToken: refreshToken })
        return tokenData
    }

    async refreshTokens(refreshToken) {
        if (!refreshToken) {
            return null
        }

        const userData = this.validateRefreshToken(refreshToken)
        const tokenFromDb = await this.findToken(refreshToken)

        if (!userData || !tokenFromDb) {
            return null
        }

        const user = await User.findById(userData.id).populate("role");
        if (!user) return null;

        const tokens = this.generateTokens({ id: user._id, role: user.role.value, disabled: user.disabled })

        await this.saveToken(user._id, tokens.refreshToken)
        return {
            tokens: { accessToken: tokens.accessToken, refreshToken: tokens.refreshToken }, username: user.username, role: user.role.value, id: user._id
        }
    }
}

module.exports = new TokenService()