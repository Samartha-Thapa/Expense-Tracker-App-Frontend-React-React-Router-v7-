import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
    baseURL: API_URL,
    timeout: 1000,
    headers: {'X-Custom-Header': 'footbar'}
})

export default api;