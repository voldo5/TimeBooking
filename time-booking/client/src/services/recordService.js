import api from "./api"

import { useRecordStore, useLoadStore } from "@store/store";


class RecordService {
    async getRecords() {
        try {
            useLoadStore.getState().setLoading(true)
            const response = await api.get('/records')
            if (!response.data) {
                console.log({ message: "Error in route get/records" })
                return
            }
            useRecordStore.getState().setRecords(response.data)
            console.log(`Set records. Count: ${response.data.length}`)
            useLoadStore.getState().setLoading(false)
        } catch (e) {
            console.log({ message: e.message });
        }

    }

    async createNewRecord(newRecord, setError) {
        try {
            const response = await api.post('/record', newRecord)
            if (!response.data) {
                console.log({ message: "Error in route post/record" })
                return
            }
            useRecordStore.getState().addRecord(response.data)
            console.log(`Record added. CreatedBy: ${response.data.createdBy};\nComment: ${response.data.comment}`)
        } catch (e) {
            setError("Record not added");
            console.log({ message: "Record not added", error: e.message });
        }
    }

    async editRecord(updatedRecord, setError) {
        try {
            const response = await api.put(`/record/${updatedRecord.id}`, updatedRecord)
            if (!response.data) {
                console.log({ message: "Error in route put/record" })
                return
            }
            useRecordStore.getState().updateRecord(response.data)
            console.log(`Record updated. CreatedBy: ${response.data.createdBy};\nComment: ${response.data.comment}`)
        } catch (e) {
            setError("Record not updated");
            console.log({ message: "Record not updated", error: e.message });
        }
    }


    async deleteExistingRecord(deletedRecord) {
        try {
            const response = await api.delete(`/record/${deletedRecord.id}`)
            if (!response.data) {
                console.log({ message: "Error in route delete/record" })
                return
            }
            useRecordStore.getState().deleteRecord(response.data)
            console.log(`Record deleted. CreatedBy: ${response.data.createdBy};\nComment: ${response.data.comment}`)
        } catch (e) {
            console.log({ message: "Record not deleted", error: e.message });
        }
    }

}

export default new RecordService()