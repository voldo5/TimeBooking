import api from './api'
import { useProjectStore } from '@store/store'
import { useAlertStore } from "@/store/modalWindowStore";

class ProjectService {
    async getProjects() {
        try {
            const response = await api.get('/projects')
            if (!response.data) {
                console.log({ message: 'Error in route get/projects' })
                return false
            }
            useProjectStore.getState().setProjects(response.data)
            // useAlertStore.getState().addAlert(`Get projects`, `Count: ${response.data.length}`, "success")
            return true
        } catch (e) {
            const errorMessage = e.response?.data?.message || e.message || 'Unknown error';
            useAlertStore.getState().addAlert("Projects not received", errorMessage, "error")
            return false
        }
    }

    async createProject(newProject, setError) {
        try {
            const response = await api.post('/project', newProject)
            if (!response.data) {
                console.log({ message: 'Error in route post/project' })
                return false
            }
            useProjectStore.getState().addProject(response.data.name)
            useAlertStore.getState().addAlert(`Project added`, `Count: ${response.data.name}`, "success")
            return true
        } catch (e) {
            setError?.('Project not added')
            const errorMessage = e.response?.data?.message || e.message || 'Unknown error';
            useAlertStore.getState().addAlert("Project not added", errorMessage, "error")
            return false
        }
    }

    async editProject(updatedProject, setError) {
        try {
            const response = await api.put(`/project/${updatedProject.oldData}`, updatedProject)
            if (!response.data) {
                console.log({ message: 'Error in route put/project' })
                return false
            }
            useProjectStore.getState().updateProject(response.data)
            useAlertStore.getState().addAlert(`Project updated`, `Count: ${response.data.name}`, "success")
            return true
        } catch (e) {
            setError?.('Project not updated')
            const errorMessage = e.response?.data?.message || e.message || 'Unknown error';
            useAlertStore.getState().addAlert("Project not updated", errorMessage, "error")
            return false
        }
    }

    async deleteProject(deletedProject) {
        try {
            const response = await api.delete(`/project/${deletedProject.name}`)
            if (!response.data) {
                console.log({ message: 'Error in route delete/project' })
                return false
            }
            useProjectStore.getState().deleteProject(response.data)
            useAlertStore.getState().addAlert(`Project deleted`, `Count: ${response.data.name}`, "success")
            return true
        } catch (e) {
            const errorMessage = e.response?.data?.message || e.message || 'Unknown error';
            useAlertStore.getState().addAlert("Project not deleted", errorMessage, "error")
            return false
        }
    }
}

export default new ProjectService()
