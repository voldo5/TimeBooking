import api from "./api"

import { useRecordStore } from "@/store/dataStore";
import { useAlertStore } from "@/store/modalWindowStore";
import { useLoadStore } from "@/store/uiStore";
/*
A class is useful when:

you store internal state (this.something)

you need inheritance

you need multiple instances

you want encapsulation of private fields

But in your code:

every method is stateless

nothing uses this

you export a single instance (export default new RecordService())

all logic is functional

So the class is acting like a namespace, not an object.

Better alternative: a simple object

*/
class RecordService {
    async getRecords() {
        try {
            useLoadStore.getState().setLoading(true)
            const response = await api.get('/records')
            if (!response.data) {
                console.log({ message: "Error in route get/records" })
                //is not it needed to add alert ?
                return false
            }
            useRecordStore.getState().setRecords(response.data)
            useLoadStore.getState().setLoading(false)
            return true
        } catch (e) {
            const errorMessage = e.response?.data?.message || e.message || 'Unknown error';
            useRecordStore.getState().setRecords([])
            useAlertStore.getState().addAlert("Records not received", errorMessage, "error")
            useLoadStore.getState().setLoading(false)
            return false
        }

    }

    async createNewRecord(newRecord, setError) {
        try {
            const response = await api.post('/record', newRecord)
            if (!response.data) {
                console.log({ message: "Error in route post/record" })
                //is not it needed to add alert ?
                return false
            }
            useRecordStore.getState().addRecord(response.data)
            useAlertStore.getState().addAlert(`Record added`, `CreatedBy: ${response.data.createdBy}; Project: ${response.data.project}`, "success")
            return true
        } catch (e) {
            const errorMessage = e.response?.data?.message || e.message || 'Unknown error';
            useAlertStore.getState().addAlert("Record not added", errorMessage, "error")
            setError("Record not added");
            return false
        }
    }

    async editRecord(updatedRecord, setError) {
        try {
            const response = await api.put(`/record/${updatedRecord.id}`, updatedRecord)
            if (!response.data) {
                console.log({ message: "Error in route put/record" })
                //is not it needed to add alert ?
                return false
            }
            useRecordStore.getState().updateRecord(response.data)
            useAlertStore.getState().addAlert(`Record updated`, `CreatedBy: ${response.data.createdBy}; Project: ${response.data.project}`, "success")
            return true
        } catch (e) {
            const errorMessage = e.response?.data?.message || e.message || 'Unknown error';
            useAlertStore.getState().addAlert("Record not updated", errorMessage, "error")
            setError("Record not updated");
            return false
        }
    }


    async deleteExistingRecord(deletedRecord) {
        try {
            const response = await api.delete(`/record/${deletedRecord.id}`)
            if (!response.data) {
                console.log({ message: "Error in route delete/record" })
                //is not it needed to add alert ?
                return false
            }
            useRecordStore.getState().deleteRecord(response.data)
            useAlertStore.getState().addAlert(`Record deleted`, `CreatedBy: ${response.data.createdBy}; Project: ${response.data.project}`, "success")
            return true
        } catch (e) {
            const errorMessage = e.response?.data?.message || e.message || 'Unknown error';
            useAlertStore.getState().addAlert("Record not deleted", errorMessage, "error")
            return false
        }
    }

    async deleteExistingRecords(project) {
        try {
            const response = await api.delete(`/records`, { data: { project } })
            if (!response.data) {
                console.log({ message: "Error in route delete/records" })
                //is not it needed to add alert ?
                return false
            }
            useRecordStore.getState().deleteRecords(response.data[0].project)
            useAlertStore.getState().addAlert(`Records deleted`, `Count: ${response.data.length}`, "success")
            return true
        } catch (e) {
            const errorMessage = e.response?.data?.message || e.message || 'Unknown error';
            useAlertStore.getState().addAlert("Records not deleted", errorMessage, "error")
            return false
        }
    }

}

export default new RecordService()