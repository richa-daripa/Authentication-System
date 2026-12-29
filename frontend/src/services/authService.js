import axios from 'axios';
import { API_BASEURL } from '../config/apiConfig';

const api = axios.create({
    baseURL: API_BASEURL,
    withCredentials: true,
})

export const verifyEmail = async (token) => {
    const response = await api.post('/register/verify', {token});
    return response.data;
}

export const resendVerification = async (email) => {
    const response = await api.post('/register/resend-verification', {email});
    return response.data;
}