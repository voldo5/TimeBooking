import api from "./api"

import { useUserStore } from "@store/store"
import { useAlertStore } from "@/store/modalWindowStore";

class UserService {
    async getUsers() {
        try {
            const response = await api.get('/users')
            if (!response.data) {
                console.log({ message: "Error in route get/users" })
                return
            }
            useUserStore.getState().setUsers(response.data)
            useAlertStore.getState().addAlert(`Get users`, `Count: ${response.data.length}`, "success")
        } catch (e) {
            useAlertStore.getState().addAlert("Users not received", e.message, "error")
        }

    }

    async createNewUser(newRecord, setError) {
        try {
            const response = await api.post('/user', newRecord)
            if (!response.data) {
                console.log({ message: "Error in route post/user" })
                return
            }
            useUserStore.getState().addUser(response.data);
            useAlertStore.getState().addAlert(`User added`, `Username: ${response.data.username}`, "success")
        } catch (e) {
            setError("User not added")
            useAlertStore.getState().addAlert("User not added", e.message, "error")
        }
    }

    async editUser(updatedRecord, setError) {
        try {
            const response = await api.put(`/user/${updatedRecord.id}`, updatedRecord)
            if (!response.data) {
                console.log({ message: "Error in route put/user" })
                return
            }
            useUserStore.getState().updateUser(response.data)
            useAlertStore.getState().addAlert(`User updated`, `Username: ${response.data.username}`, "success")
        } catch (e) {
            setError("User not updated");
            useAlertStore.getState().addAlert("User not updated", e.message, "error")
        }
    }


    async deleteExistingUser(deletedRecord) {
        try {
            const response = await api.delete(`/user/${deletedRecord.id}`)
            if (!response.data) {
                console.log({ message: "Error in route delete/user" })
                return
            }
            useUserStore.getState().deleteUser(response.data)
            useAlertStore.getState().addAlert(`User deleted`, `Username: ${response.data.username}`, "success")
        } catch (e) {
            useAlertStore.getState().addAlert("User not deleted", e.message, "error")
        }
    }
}


export default new UserService()