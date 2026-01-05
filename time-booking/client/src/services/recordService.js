import api from "./api"

import { useRecordStore, useLoadStore } from "@store/store";
import { useAlertStore } from "@/store/modalWindowStore";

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
            useAlertStore.getState().addAlert(`Get records`, `Count: ${response.data.length}`, "success")
            useLoadStore.getState().setLoading(false)
        } catch (e) {
            useAlertStore.getState().addAlert("Records not received", e.message, "error")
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
            useAlertStore.getState().addAlert(`Record added`, `CreatedBy: ${response.data.createdBy}; Comment: ${response.data.comment}`, "success")
        } catch (e) {
            useAlertStore.getState().addAlert("Record not added", e.message, "error")
            setError("Record not added");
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
            useAlertStore.getState().addAlert(`Record updated`, `CreatedBy: ${response.data.createdBy}; Comment: ${response.data.comment}`, "success")
        } catch (e) {
            useAlertStore.getState().addAlert("Record not updated", e.message, "error")
            setError("Record not updated");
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
            useAlertStore.getState().addAlert(`Record deleted`, `CreatedBy: ${response.data.createdBy}; Comment: ${response.data.comment}`, "success")
        } catch (e) {
            useAlertStore.getState().addAlert("Record not deleted", e.message, "error")
        }
    }

}

export default new RecordService()