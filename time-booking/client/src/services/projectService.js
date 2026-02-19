import api from './api'
import { useProjectStore } from '@/store/dataStore'
import { useAlertStore } from "@/store/modalWindowStore";

class ProjectService {
        // the same - if there are no fields and constructor in class - the better decision is using simple object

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
            useProjectStore.getState().setProjects([])
            useAlertStore.getState().addAlert("Projects not received", errorMessage, "error")
            return false
        }
    }

    async createProject(newProject, setError, isRecordCreating = false) {
        try {
            const response = await api.post('/project', newProject)
            if (!response.data) {
                console.log({ message: 'Error in route post/project' })
                //is not it needed to add alert ?
                return false
            }
            useProjectStore.getState().addProject(response.data)
            useAlertStore.getState().addAlert(`Project added`, `Name: ${response.data.name}`, "success")
            return true
        } catch (e) {
            setError?.('Project not added')
            const errorMessage = e.response?.data?.message || e.message || 'Unknown error';
            if (!isRecordCreating && e.response?.data?.message !== "Project already exists") {
                useAlertStore.getState().addAlert("Project not added", errorMessage, "error")
            }
            //is not it needed to add alert "Project already exists" ?
            return false
        }
    }

    async editProject(updatedProject, setError) {
        try {
            const response = await api.put(`/project/${updatedProject.id}`, updatedProject)
            if (!response.data) {
                console.log({ message: 'Error in route put/project' })
                //is not it needed to add alert ?
                return false
            }
            useProjectStore.getState().updateProject(response.data)
            useAlertStore.getState().addAlert(`Project updated`, `Name: ${response.data.name}`, "success")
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
            const response = await api.delete(`/project/${deletedProject.id}`)
            if (!response.data) {
                console.log({ message: 'Error in route delete/project' })
                //is not it needed to add alert ?
                return false
            }
            useProjectStore.getState().deleteProject(response.data)
            useAlertStore.getState().addAlert(`Project deleted`, `Name: ${response.data.name}`, "success")
            return true
        } catch (e) {
            const errorMessage = e.response?.data?.message || e.message || 'Unknown error';
            useAlertStore.getState().addAlert("Project not deleted", errorMessage, "error")
            return false
        }
    }
}

export default new ProjectService()
