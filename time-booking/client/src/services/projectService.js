import api from './api'
import { useProjectStore } from '@store/store'
import { useAlertStore } from "@/store/modalWindowStore";

class ProjectService {
    async getProjects() {
        try {
            const response = await api.get('/projects')
            if (!response.data) {
                console.log({ message: 'Error in route get/projects' })
                return
            }
            useProjectStore.getState().setProjects(response.data)
            useAlertStore.getState().addAlert(`Get projects`, `Count: ${response.data.length}`, "success")
        } catch (e) {
            useAlertStore.getState().addAlert("Projects not received", e.message, "error")
        }
    }

    async createProject(newProject, setError) {
        try {
            const response = await api.post('/project', newProject)
            if (!response.data) {
                console.log({ message: 'Error in route post/project' })
                return
            }
            useProjectStore.getState().addProject(response.data.name)
            useAlertStore.getState().addAlert(`Project added`, `Count: ${response.data.name}`, "success")
        } catch (e) {
            setError?.('Project not added')
            useAlertStore.getState().addAlert("Project not added", e.message, "error")
        }
    }

    async editProject(updatedProject, setError) {
        try {
            const response = await api.put(`/project/${updatedProject.oldData}`, updatedProject)
            if (!response.data) {
                console.log({ message: 'Error in route put/project' })
                return
            }
            useProjectStore.getState().updateProject(response.data)
            useAlertStore.getState().addAlert(`Project updated`, `Count: ${response.data.name}`, "success")
        } catch (e) {
            setError?.('Project not updated')
            useAlertStore.getState().addAlert("Project not updated", e.message, "error")
        }
    }

    async deleteProject(deletedProject) {
        try {
            const response = await api.delete(`/project/${deletedProject.name}`)
            if (!response.data) {
                console.log({ message: 'Error in route delete/project' })
                return
            }
            useProjectStore.getState().deleteProject(response.data)
            useAlertStore.getState().addAlert(`Project deleted`, `Count: ${response.data.name}`, "success")
        } catch (e) {
            useAlertStore.getState().addAlert("Project not deleted", e.message, "error")
        }
    }
}

export default new ProjectService()
