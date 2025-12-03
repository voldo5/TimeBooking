const { Router } = require("express")
const serverRouter = new Router()

const authController = require('../controllers/authController')
const userController = require('../controllers/userController')
const recordController = require('../controllers/recordController')

const authMiddleware = require('../middlewares/auth-middleware')

// authRouter.post('/register', authController.register)
serverRouter.post('/login', authController.login)
serverRouter.post('/logout', authMiddleware, authController.logout)
serverRouter.get('/refresh', authController.refresh)

serverRouter.get('/roles', authMiddleware, userController.getRoles)
serverRouter.get('/users', authMiddleware, userController.getUsers)
serverRouter.post('/user', authMiddleware, userController.newUser)
serverRouter.put('/user/:id', authMiddleware, userController.editUser)
serverRouter.delete('/user/:id', authMiddleware, userController.deleteUser)

serverRouter.get('/records', authMiddleware, recordController.getRecords)
serverRouter.post('/record', authMiddleware, recordController.newRecord)
serverRouter.put('/record/:id', authMiddleware, recordController.editRecord)
serverRouter.delete('/record/:id', authMiddleware, recordController.deleteRecord)


module.exports = serverRouter

// Get /login

// Post /user
// Get /user/name
// Get /users
// Put /user/name
// Delete /user/name

// Get / roles

// Get /records
// Post /record
// Delete /record/name
// Put /record/name