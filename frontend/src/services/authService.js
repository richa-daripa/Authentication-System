import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL,
    withCredentials: true,
})

export const verifyEmail = async (token) => {
    const response = await api.post('/register/verify', token);
    return response.data;
}