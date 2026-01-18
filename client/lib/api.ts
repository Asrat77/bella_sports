import axios from 'axios';
import toast from 'react-hot-toast';

// Create Axios instance
const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL + "/api/v1" || 'http://localhost:3000/api/v1',
    headers: {
        'Content-Type': 'application/json',
        'ngrok-skip-browser-warning': 'true',
    },
});

// Helper to get tokens from Zustand persisted storage
// We do this manually to avoid importing the store and causing circular dependencies
const getTokens = () => {
    if (typeof window === 'undefined') return { userToken: null, adminToken: null };

    try {
        const storageStr = localStorage.getItem('bellasport-auth');
        if (!storageStr) return { userToken: null, adminToken: null };

        const storage = JSON.parse(storageStr);
        return {
            userToken: storage.state?.token || null,
            adminToken: storage.state?.adminToken || null
        };
    } catch (e) {
        console.error('Failed to parse auth storage', e);
        return { userToken: null, adminToken: null };
    }
};

// Request interceptor to add Auth Token
api.interceptors.request.use(
    (config) => {
        const { userToken, adminToken } = getTokens();

        // Determine which token to use
        // If request is to /admin/*, prefer admin token
        if (config.url?.includes('/admin') && adminToken) {
            config.headers.Authorization = `Bearer ${adminToken}`;
        } else if (userToken) {
            // Default to user token for non-admin routes, or if we only have user token
            config.headers.Authorization = `Bearer ${userToken}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Extract error message from response
        let errorMessage = 'An unexpected error occurred';

        if (error.response) {
            // Backend returned an error response
            const { data, status } = error.response;

            if (status === 401) {
                errorMessage = 'Authentication required. Please log in.';
            } else if (status === 403) {
                errorMessage = 'You do not have permission to perform this action.';
            } else if (status === 404) {
                errorMessage = 'The requested resource was not found.';
            } else if (status === 422) {
                // Validation errors
                if (data.errors && Array.isArray(data.errors)) {
                    errorMessage = data.errors.join(', ');
                } else if (data.error) {
                    errorMessage = data.error;
                }
            } else if (data.error) {
                errorMessage = data.error;
            } else if (data.message) {
                errorMessage = data.message;
            }
        } else if (error.request) {
            // Network error
            errorMessage = 'Network error. Please check your connection.';
        }

        // Show toast notification
        toast.error(errorMessage, {
            duration: 5000,
        });

        return Promise.reject(error);
    }
);

export default api;
