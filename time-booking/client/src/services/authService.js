import api from "./api"

import { useUserStore } from "@/store/dataStore";
import { useAlertStore } from "@/store/modalWindowStore";

class AuthService {
    // the same - if there are no fields and constructor in class - the better decision is using simple object


    async loginUser({ username, password }, setError) {
        try {
            const response = await api.post('/login', { username, password })
            const tokens = response?.data?.tokens

            if (tokens) {
                localStorage.setItem('accessToken', tokens.accessToken);
            }

            useUserStore.getState().setAuthUser({
                username: response.data.username,
                role: response.data.role,
                id: response.data.id,
            })

            useAlertStore.getState().addAlert(`Login success`, `Welcome ${response.data.username}`, "success")

            return true
        } catch (e) {
            const errorMessage = e.response?.data?.message || e.message || 'Unknown error';
            setError?.(`${errorMessage}`)
            useAlertStore.getState().addAlert("Login error", errorMessage, "error")
            return false
        }

    }

    async logOutUser() {
        try {
            const res = await api.post('/logout')
            if (!res?.error) {
                localStorage.removeItem("accessToken")
            }

            return true
        } catch (e) {
            const errorMessage = e.response?.data?.message || e.message || 'Unknown error';
            useAlertStore.getState().addAlert("Logout error", errorMessage, "error")
            return false
        }
    }

    async checkAuth() {
        try {
            const response = await api.get('/refresh')
            const tokens = response?.data?.tokens


            if (tokens?.accessToken) {
                localStorage.setItem('accessToken', tokens.accessToken)
                useUserStore.getState().setAuthUser({
                    username: response.data.username,
                    role: response.data.role,
                    id: response.data.id,
                })
                return true
            }

        } catch (e) {
            const errorMessage = e.response?.data?.message || e.message || 'Unknown error';
            console.log(errorMessage)
            // useAlertStore.getState().addAlert("Logout error", errorMessage, "error")
            return false
        }
    }
}

export default new AuthService()


