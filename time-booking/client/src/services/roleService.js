import api from './api'
import { useRoleStore } from '@store/store'
import { useAlertStore } from "@/store/modalWindowStore";

class RoleService {
    async getRoles() {
        try {
            const response = await api.get('/roles')
            if (!response.data) {

                console.log({ message: 'Error in route get/roles' })
                return
            }
            useRoleStore.getState().setRoles(response.data)
            useAlertStore.getState().addAlert(`Get roles`, `Count: ${response.data.length}`, "success")
        } catch (e) {
            useAlertStore.getState().addAlert("Roles not received", e.message, "error")
        }
    }
}

export default new RoleService()
