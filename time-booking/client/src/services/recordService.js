import api from "./api"

class RecordService {
    async getRecords() {
        try {
            const response = await api.get('/records')
            return response.data
        } catch (e) {
            console.log({ message: e.message });
            return { message: e.message, res: e.response };

        }

    }

    async createNewRecord(newRecord, setError) {
        try {
            const res = await api.post('/record', newRecord)
            return res
        } catch (e) {
            setError("User not added")
            console.log({ message: "User not added" });
            return { message: e.message, res: e.response };
        }
    }

    async editRecord(updatedRecord, setError) {
        try {
            const res = await api.put(`/record/${updatedRecord.id}`, updatedRecord)
            return res
        } catch (e) {
            setError("User not updated");
            console.log({ message: "User not updated" });
            return { message: e.message, res: e.response };
        }
    }


    async deleteExistingRecord(deletedRecordID) {
        try {
            const res = await api.delete(`/record/${deletedRecordID}`)
            return res
        } catch (e) {
            console.log({ message: "User not deleted" });
            return { message: e.message, res: e.response };
        }
    }

}

export default new RecordService()