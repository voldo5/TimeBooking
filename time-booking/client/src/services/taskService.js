import api from './api'
import { useTaskStore } from '@store/store'
import { useAlertStore } from "@/store/modalWindowStore";

class TaskService {
    async getTasks() {
        try {
            const response = await api.get('/tasks')
            if (!response.data) {
                console.log({ message: 'Error in route get/tasks' })
                return
            }
            useTaskStore.getState().setTasks(response.data)
            useAlertStore.getState().addAlert(`Get tasks`, `Count: ${response.data.length}`, "success")
        } catch (e) {
            useAlertStore.getState().addAlert("Tasks not received", e.message, "error")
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
            useAlertStore.getState().addAlert(`Task added`, `Name: ${response.data.name}.`, "success")
        } catch (e) {
            setError?.('Task not added')
            useAlertStore.getState().addAlert("Task not added", e.message, "error")
        }
    }

    async editTask(updatedTask, setError) {
        try {
            const response = await api.put(`/ task / ${updatedTask.oldData}`, updatedTask)
            if (!response.data) {
                console.log({ message: 'Error in route put/task' })
                return
            }
            useTaskStore.getState().updateTask(response.data)
            useAlertStore.getState().addAlert(`Task updated`, `Name: ${response.data.name}.`, "success")
        } catch (e) {
            setError?.('Task not updated')
            useAlertStore.getState().addAlert("Task not updated", e.message, "error")
        }
    }



    async deleteTask(deletedTask) {
        try {
            const response = await api.delete(`/ task / ${deletedTask.name}`)
            if (!response.data) {
                console.log({ message: 'Error in route delete/task' })
                return
            }
            useTaskStore.getState().deleteTask(response.data)
            useAlertStore.getState().addAlert(`Task deleted`, ` Name: ${response.data.name}.`, "success")
        } catch (e) {
            useAlertStore.getState().addAlert("Task not deleted", e.message, "error")
        }
    }
}

export default new TaskService()
