const {Router} = require("express")
const serverRouter = new Router()
const authController = require('../controllers/authController')
const userController = require('../controllers/userController')
const recordController = require('../controllers/recordController')

// authRouter.post('/register', authController.register)
serverRouter.post('/login', authController.login)
serverRouter.post('/logout', authController.logout)
serverRouter.get('refresh', authController.refresh)

serverRouter.get('/roles', userController.getRoles)
serverRouter.get('/users', userController.getUsers)
serverRouter.post('/user', userController.newUser)
serverRouter.put('/user/:id', userController.editUser)
serverRouter.delete('/user/:id', userController.deleteUser)

serverRouter.get('/records', recordController.getRecords)
serverRouter.post('/record', recordController.newRecord)
serverRouter.put('/record/:id', recordController.editRecord)
serverRouter.delete('/record/:id', recordController.deleteRecord)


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