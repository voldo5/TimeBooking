import axios from "axios"

const api = axios.create({
    baseURL: "http://localhost:5000/server",
    withCredentials: true
})

//would be better to use 
/*
export const HTTP_STATUS = {
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_ERROR: 500,
};

*/

api.interceptors.request.use((config) => {
    const accessToken = localStorage.getItem("accessToken")
    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`
    }

    return config
})

api.interceptors.response.use(
    (response) => {
        if (response.config.url.includes('/login') && response.data.tokens) {
            localStorage.setItem('accessToken', response.data.tokens.accessToken);
        }
        return response;
    },
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry &&
            !originalRequest.url.includes('/refresh')) {

            originalRequest._retry = true;

            try {
                const refreshRes = await api.get('/refresh');
                const newTokens = refreshRes.data.tokens;
                localStorage.setItem('accessToken', newTokens.accessToken);

                originalRequest.headers.Authorization = `Bearer ${newTokens.accessToken}`;
                return api(originalRequest);
            } catch (refreshError) {
                localStorage.removeItem('accessToken');
                window.location.href = '/auth';
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);


export default api