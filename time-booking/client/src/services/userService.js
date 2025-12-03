import api from "./api"

class UserService {
    async getUsers() {
        try {
            const response = await api.get('/users')
            return response.data
        } catch (e) {
            console.log({ message: e.message });
            return { message: e.message, res: e.response };

        }

    }

    async createNewUser(newRecord, setError) {
        try {
            const res = await api.post('/user', newRecord)
            return res
        } catch (e) {
            setError("User not added")
            console.log({ message: "User not added" });
            return { message: e.message, res: e.response };
        }
    }

    async editUser(updatedRecord, setError) {
        try {
            const res = await api.put(`/user/${updatedRecord.id}`, updatedRecord)
            return res
        } catch (e) {
            setError("User not updated");
            console.log({ message: "User not updated" });
            return { message: e.message, res: e.response };
        }
    }


    async deleteExistingUser(deletedRecordID) {
        try {
            const res = await api.delete(`/user/${deletedRecordID}`)
            return res
        } catch (e) {
            console.log({ message: "User not deleted" });
            return { message: e.message, res: e.response };
        }
    }
}


export default new UserService()