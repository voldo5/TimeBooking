const { Router } = require("express")
const serverRouter = new Router()

const authController = require('../controllers/authController')
const userController = require('../controllers/userController')
const recordController = require('../controllers/recordController')
const projectController = require('../controllers/projectController')
const taskController = require('../controllers/taskController')

const authMiddleware = require('../middlewares/auth-middleware')

// authRouter.post('/register', authController.register)
serverRouter.post('/login', authController.login)
serverRouter.post('/logout', authMiddleware, authController.logout)
serverRouter.get('/refresh', authController.refresh)

serverRouter.get('/roles', authMiddleware, userController.getRoles)
serverRouter.get('/users', authMiddleware, userController.getUsers)
serverRouter.post('/user', authMiddleware, userController.newUser)
serverRouter.put('/user/profile', authMiddleware, userController.profile)
serverRouter.put('/user/:id', authMiddleware, userController.editUser)
serverRouter.delete('/user/:id', authMiddleware, userController.deleteUser)

serverRouter.get('/records', authMiddleware, recordController.getRecords)
serverRouter.post('/record', authMiddleware, recordController.newRecord)
serverRouter.put('/record/:id', authMiddleware, recordController.editRecord)
serverRouter.delete('/record/:id', authMiddleware, recordController.deleteRecord)
serverRouter.delete('/records', authMiddleware, recordController.deleteRecords)

serverRouter.get('/projects', authMiddleware, projectController.getProjects)
serverRouter.post('/project', authMiddleware, projectController.newProject)
serverRouter.put('/project/:id', authMiddleware, projectController.editProject)
serverRouter.delete('/project/:id', authMiddleware, projectController.deleteProject)

serverRouter.get('/tasks', authMiddleware, taskController.getTasks)
serverRouter.post('/task', authMiddleware, taskController.newTask) 
serverRouter.put('/task/:name', authMiddleware, taskController.editTask) 
serverRouter.delete('/task/:name', authMiddleware, taskController.deleteTask)  


module.exports = serverRouter

// Get /login

// Post /user
// Get /user/id
// Get /users
// Put /user/id
// Delete /user/id

// Get / roles

// Get /records
// Post /record
// Delete /record/id
// Put /record/id

// Get /tasks
// Post /task
// Delete /task/id
// Put /task/id

// Get /projects
// Post /project
// Delete /project/id
// Put /project/id