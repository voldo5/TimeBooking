import api from './api'
import { useProjectStore } from '@store/store'

class ProjectService {
    async getProjects() {
        try {
            const response = await api.get('/projects')
            if (!response.data) {
                console.log({ message: 'Error in route get/projects' })
                return
            }
            useProjectStore.getState().setProjects(response.data)
            console.log(`Set projects. Count: ${response.data.length}`)
        } catch (e) {
            console.log({ message: e.message })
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
            console.log(`Project added. Name: ${response.data.name}`)
        } catch (e) {
            setError?.('Project not added')
            console.log({ message: 'Project not added', error: e.message })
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
            console.log(`Project updated. Name: ${response.data.name}`)
        } catch (e) {
            setError?.('Project not updated')
            console.log({ message: 'Project not updated', error: e.message })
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
            console.log(`Project deleted. Name: ${response.data.name}`)
        } catch (e) {
            console.log({ message: 'Project not deleted', error: e.message })
        }
    }
}

export default new ProjectService()
