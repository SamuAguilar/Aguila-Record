import axios from 'axios';

// URL Base de tu backend 
const API_URL = 'http://localhost:4000/api';

//  Creación de una instancia de Axios
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

//Interceptor de Peticiones - Añade el JWT
api.interceptors.request.use(
    (config) => {

        const token = localStorage.getItem('token'); 
        
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Interceptor de Respuestas
api.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status;
        
        if (status === 401 || status === 403) {
            console.error("Acceso denegado o sesión expirada. Token rechazado.");
        }
        return Promise.reject(error);
    }
);

export default api;