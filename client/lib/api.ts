import axios from 'axios';

// Create Axios instance
const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add Auth Token
api.interceptors.request.use(
    (config) => {
        // Check for user session
        const userSession = typeof window !== 'undefined' ? localStorage.getItem('user_session') : null;
        const adminToken = typeof window !== 'undefined' ? localStorage.getItem('admin_token') : null;

        // Prioritize Admin token if we are in admin routes (needs detection logic if strictly separate)
        // Or just send what we have. API usually distinguishes by endpoint or header.
        // Based on docs:
        // User: Authorization: Bearer {user_session_token}
        // Admin: Authorization: Bearer {admin_api_token}

        // Simple logic: if in admin section, use admin token.
        // However, since we might not know the route here easily without context, 
        // we can check if we have an admin token and if the request url starts with /admin.

        if (config.url?.includes('/admin') && adminToken) {
            config.headers.Authorization = `Bearer ${adminToken}`;
        } else if (userSession) {
            config.headers.Authorization = `Bearer ${userSession}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for handling common errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Handle 401 Unauthorized
        if (error.response && error.response.status === 401) {
            // clear storage if needed, or redirect
            // window.location.href = '/login'; 
            // Be careful with auto-redirects in libs
            console.warn('Unauthorized access');
        }
        return Promise.reject(error);
    }
);

export default api;
