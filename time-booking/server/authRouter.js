const Router = require("express")
const authRouter = new Router()
const authController = require('./authController')

authRouter.post('/register', authController.register)
authRouter.post('/login', authController.login)
authRouter.get('/roles', authController.getRoles)

module.exports = authRouter