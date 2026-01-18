import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface User {
    id: string;
    telegram_id: string;
    first_name: string;
    last_name?: string;
    username?: string;
    photo_url?: string;
    phone_number?: string;
    phoneVerified?: boolean;
    // Add other fields as needed
}

export interface AdminUser {
    id: string;
    email: string;
    name: string;
    role: string;
}

interface AuthState {
    // User Session
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;

    // Admin Session
    adminUser: AdminUser | null;
    adminToken: string | null;
    isAdminAuthenticated: boolean;

    // Actions
    loginUser: (user: User, token: string) => void;
    logoutUser: () => void;
    updateUser: (updates: Partial<User>) => void;

    loginAdmin: (admin: AdminUser, token: string) => void;
    logoutAdmin: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            // User
            user: null,
            token: null,
            isAuthenticated: false,

            // Admin
            adminUser: null,
            adminToken: null,
            isAdminAuthenticated: false,

            // Actions
            loginUser: (user, token) => set({
                user,
                token,
                isAuthenticated: true
            }),

            logoutUser: () => set({
                user: null,
                token: null,
                isAuthenticated: false
            }),

            updateUser: (updates) => set((state) => ({
                user: state.user ? { ...state.user, ...updates } : null
            })),

            loginAdmin: (adminUser, adminToken) => set({
                adminUser,
                adminToken,
                isAdminAuthenticated: true
            }),

            logoutAdmin: () => set({
                adminUser: null,
                adminToken: null,
                isAdminAuthenticated: false
            }),
        }),
        {
            name: 'bellasport-auth',
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                user: state.user,
                token: state.token,
                isAuthenticated: state.isAuthenticated,
                adminUser: state.adminUser,
                adminToken: state.adminToken,
                isAdminAuthenticated: state.isAdminAuthenticated,
            }),
        }
    )
);
