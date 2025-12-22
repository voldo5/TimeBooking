import api from './api'
import { useRoleStore } from '@store/store'

class RoleService {
    async getRoles() {
        try {
            const response = await api.get('/roles')
            if (!response.data) {
                console.log({ message: 'Error in route get/roles' })
                return
            }
            useRoleStore.getState().setRoles(response.data)
            console.log(`Set roles. Count: ${response.data.length}`)
        } catch (e) {
            console.log({ message: e.message })
        }
    }
}

export default new RoleService()
