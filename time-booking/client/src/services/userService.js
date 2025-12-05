import api from "./api"

import { useUserStore } from "@store/store"

class UserService {
    async getUsers() {
        try {
            const response = await api.get('/users')
            if (!response.data) {
                console.log({ message: "Error in route get/users" })
                return
            }
            useUserStore.getState().setUsers(response.data)
            console.log(`Set users. Count: ${response.data.length}`)
        } catch (e) {
            console.log({ message: e.message });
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
            console.log(`User added. Username: ${response.data.username}`)
        } catch (e) {
            setError("User not added")
            console.log({ message: "User not added", error: e.message });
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
            console.log(`User updated. Username: ${response.data.username}`)
        } catch (e) {
            setError("User not updated");
            console.log({ message: "User not updated", error: e.message });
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
            console.log(`User deleted. Username: ${response.data.username}`)
        } catch (e) {
            console.log({ message: "User not deleted", error: e.message });
        }
    }
}


export default new UserService()