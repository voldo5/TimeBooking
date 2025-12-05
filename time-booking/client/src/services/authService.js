import api from "./api"

import { useUserStore } from "@store/store";


class AuthService {


    async loginUser({ username, password }, setError) {
        try {
            const response = await api.post('/login', { username, password })
            const tokens = response?.data?.tokens

            if (tokens) {
                localStorage.setItem('accessToken', tokens.accessToken);
            }
            return { username: response.data.username, role: response.data.role, id: response.data.id }
        } catch (e) {
            if (e.response?.status === 401) {
                setError("Wrong username or password!!!");
            } else {
                console.log({ message: e.message });
                setError("Network error! Check connection!!!");
            }
        }

    }

    async logOutUser() {
        try {
            const res = await api.post('/logout')
            if (!res?.error) {
                localStorage.removeItem("accessToken")
            }

            return res
        } catch (e) {
            return { message: e.message, res: e.response };
        }
    }

    async checkAuth() {
        try {
            const res = await api.get('/refresh')
            const tokens = res?.data?.tokens


            if (tokens?.accessToken) {
                localStorage.setItem('accessToken', tokens.accessToken)
                useUserStore.getState().setAuthUser({
                    username: res.data.username,
                    role: res.data.role,
                    id: res.data.id,
                })
                return { success: true, data: res.data }
            }

        } catch (e) {
            return { message: e.message, res: e.response, success: false };
        }
    }
}

export default new AuthService()


