import api from './api'
import { useTaskStore } from '@store/store'

class TaskService {
    async getTasks() {
        try {
            const response = await api.get('/tasks')
            if (!response.data) {
                console.log({ message: 'Error in route get/tasks' })
                return
            }
            useTaskStore.getState().setTasks(response.data)
            console.log(`Set tasks. Count: ${response.data.length}`)
        } catch (e) {
            console.log({ message: e.message })
        }
    }

    async createTask(newTask, setError) {
        try {
            const response = await api.post('/task', newTask)
            if (!response.data) {
                console.log({ message: 'Error in route post/task' })
                return
            }
            useTaskStore.getState().addTask(response.data.name)
            console.log(`Task added. Name: ${response.data.name}`)
        } catch (e) {
            setError?.('Task not added')
            console.log({ message: 'Task not added', error: e.message })
        }
    }

    async editTask(updatedTask, setError) {
        try {
            const response = await api.put(`/task/${updatedTask.oldData}`, updatedTask)
            if (!response.data) {
                console.log({ message: 'Error in route put/task' })
                return
            }
            useTaskStore.getState().updateTask(response.data)
            console.log(`Task updated. Name: ${response.data.name}`)
        } catch (e) {
            setError?.('Task not updated')
            console.log({ message: 'Task not updated', error: e.message })
        }
    }



    async deleteTask(deletedTask) {
        try {
            const response = await api.delete(`/task/${deletedTask.name}`)
            if (!response.data) {
                console.log({ message: 'Error in route delete/task' })
                return
            }
            useTaskStore.getState().deleteTask(response.data)
            console.log(`Task deleted. Name: ${response.data.name}`)
        } catch (e) {
            console.log({ message: 'Task not deleted', error: e.message })
        }
    }
}

export default new TaskService()
