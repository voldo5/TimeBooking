const tokenService = require('../service/tokenService')

module.exports = function (req, res, next) {
    try {
        const authHeader = req.headers.authorization
        if (!authHeader) {
            return next(res.status(401).json({ message: "There are no headers!!!" }))
        }

        const accessToken = authHeader.split(' ')[1]
        if (!accessToken) {
            return next(res.status(401).json({ message: "There are no accessToken!!!" }))
        }

        const userData = tokenService.validateAccessToken(accessToken)
        if (!userData) {
            return next(res.status(401).json({ message: "Error with token validation" }))
        }

        req.user = userData

        if (userData?.disabled) {
            return res.status(403).json({ message: "This account is disabled" })
        }

        next()

    } catch (e) {
        return next(res.status(400).json({ message: "Unauthorized Error", error: e }))
    }
}