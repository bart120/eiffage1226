import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout: 5000
});

api.interceptors.response.use(undefined, error => {
    if (axios.isAxiosError(error)) {
        console.error(`API ${error.config?.url}, error: ${error.message}`);
    }
    return Promise.reject(error);
});

export default api;