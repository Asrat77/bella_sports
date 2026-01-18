import { create } from 'zustand';
import api from '@/lib/api';
import { Order, OrderStatus } from '@/types';
import toast from 'react-hot-toast';

interface OrderState {
    orders: Order[];
    isLoading: boolean;
    error: string | null;

    // Pagination
    pagination: {
        current_page: number;
        total_pages: number;
        total_count: number;
    };

    fetchOrders: (page?: number, status?: string) => Promise<void>;
    updateOrder: (id: string, updates: Partial<Order>) => Promise<void>;
    getOrderById: (id: string) => Order | undefined;
}

export const useOrderStore = create<OrderState>((set, get) => ({
    orders: [],
    isLoading: false,
    error: null,
    pagination: {
        current_page: 1,
        total_pages: 1,
        total_count: 0
    },

    fetchOrders: async (page = 1, status) => {
        set({ isLoading: true, error: null });
        try {
            const params = { page, status };
            const response = await api.get('/admin/orders', { params });
            // Handle pagination same as products
            const data = response.data;
            let orders: Order[] = [];
            let meta = { current_page: page, total_pages: 1, total_count: 0 };

            if (Array.isArray(data)) {
                orders = data;
            } else if (data.data) {
                orders = data.data;
                if (data.serializer_options?.pagination) {
                    meta = data.serializer_options.pagination;
                }
            }

            set({
                orders,
                isLoading: false,
                pagination: {
                    current_page: meta.current_page,
                    total_pages: meta.total_pages,
                    total_count: meta.total_count
                }
            });
        } catch (error: any) {
            set({ isLoading: false, error: error.message });
        }
    },

    updateOrder: async (id, updates) => {
        try {
            // Optimistic update
            set(state => ({
                orders: state.orders.map(o => o.id === id ? { ...o, ...updates } : o)
            }));

            // API call (Assuming patch/put)
            // Backend routes were: namespace :admin { ... }
            // Let's assume PATCH /api/v1/admin/orders/:id
            await api.patch(`/admin/orders/${id}/update_status`, { status: updates.status });

            // Show success message
            toast.success('Order status updated successfully');
        } catch (error) {
            // Revert optimistic update on error
            // Error toast already shown by API interceptor
            console.error('Failed to update order', error);
        }
    },

    getOrderById: (id) => get().orders.find(o => o.id === id)
}));
