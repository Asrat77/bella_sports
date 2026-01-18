import { create } from 'zustand';
import api from '@/lib/api';
import { Product, FilterOptionsResponse } from '@/types';
import toast from 'react-hot-toast';

interface ProductState {
    products: Product[];
    isLoading: boolean;
    error: string | null;

    // Filters
    filters: FilterOptionsResponse | null;
    formOptions: any;
    activeFilters: {
        club_id?: string;
        season_id?: string;
        kit_category_id?: string;
        kit_type_id?: string;
        product_category_id?: string;
        search?: string;
    };

    // Pagination
    pagination: {
        current_page: number;
        total_pages: number;
        total_count: number;
    };

    // Actions
    fetchProducts: (page?: number) => Promise<void>;
    fetchFilters: () => Promise<void>;
    setFilter: (key: string, value: string | undefined) => void;
    clearFilters: () => void;
    addProduct: (formData: FormData) => Promise<void>;
    updateProduct: (id: string, formData: FormData) => Promise<void>;
    deleteProduct: (id: string) => Promise<void>;
    fetchFormOptions: () => Promise<any>;
}

export const useProductStore = create<ProductState>((set, get) => ({
    products: [],
    isLoading: false,
    error: null,
    filters: null,
    formOptions: null,
    activeFilters: {},
    pagination: {
        current_page: 1,
        total_pages: 1,
        total_count: 0,
    },

    fetchProducts: async (page = 1) => {
        set({ isLoading: true, error: null });
        try {
            const { activeFilters } = get();
            const params = {
                page,
                per_page: 12, // Grid 3x4 or 4x3
                q: activeFilters.search,
                club_id: activeFilters.club_id,
                season_id: activeFilters.season_id,
                kit_category_id: activeFilters.kit_category_id,
                kit_type_id: activeFilters.kit_type_id,
                product_category_id: activeFilters.product_category_id,
            };

            const response = await api.get('/products', { params });

            // Handle array response or paginated response structure
            // API docs say: Response includes pagination metadata in serializer_options
            // and data is the array.
            // But if it returns direct array, we might need to adjust.
            // Let's assume standard rails-serializer wrapper or direct array.
            // Docs say:
            // Response: Array of Product objects.
            // "Response includes pagination metadata in serializer_options"

            // Usually if it's an array, headers might have pagination or it's wrapped.
            // Let's check api result type.
            // If response.data is array, it's array.
            // If response.data.data is array, it's wrapped.

            const data = response.data;
            let products: Product[] = [];
            let meta = { current_page: page, total_pages: 1, total_count: 0 };

            if (Array.isArray(data)) {
                products = data;
                // Try to find serializer options in "meta" or separate key if possible
                // But docs say "serializer_options" which implies root object.
                // If root is array, then serializer_options can't be there unless it's a property on array (bad practice).
                // Or maybe header?
                // Or maybe the docs meant: { data: [...], serializer_options: {...} }
                // Let's assume wrapper based on docs example for pagination.
            } else if (data.data && Array.isArray(data.data)) {
                products = data.data;
                if (data.serializer_options?.pagination) {
                    meta = data.serializer_options.pagination;
                }
            } else {
                // Fallback
                products = []; // or cast data?
            }

            set({
                products: products as Product[],
                isLoading: false,
                pagination: {
                    current_page: meta.current_page,
                    total_pages: meta.total_pages,
                    total_count: meta.total_count
                }
            });
        } catch (error: any) {
            set({ isLoading: false, error: error.message || 'Failed to fetch products' });
        }
    },

    fetchFilters: async () => {
        try {
            const response = await api.get('/products/categories');
            set({ filters: response.data }); // Docs say it returns object with keys
        } catch (error) {
            console.error('Failed to fetch filters', error);
        }
    },

    setFilter: (key, value) => {
        set((state) => ({
            activeFilters: { ...state.activeFilters, [key]: value }
        }));
        get().fetchProducts(1); // Reset to page 1 on filter change
    },

    clearFilters: () => {
        set({ activeFilters: {} });
        get().fetchProducts(1);
    },

    addProduct: async (formData) => {
        set({ isLoading: true });
        try {
            await api.post('/admin/products', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            // Refresh
            await get().fetchProducts(1);
            toast.success('Product created successfully!');
        } catch (error: any) {
            set({ isLoading: false, error: error.message });
            throw error;
        }
    },

    updateProduct: async (id, formData) => {
        try {
            await api.put(`/admin/products/${id}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            // Refresh list or optimistic update
            await get().fetchProducts(1);
        } catch (error: any) {
            throw error;
        }
    },

    deleteProduct: async (id) => {
        try {
            await api.delete(`/admin/products/${id}`);
            set({
                products: get().products.filter(p => p.id !== id)
            });
        } catch (error) {
            console.error('Delete failed', error);
        }
    },

    fetchFormOptions: async () => {
        try {
            const response = await api.get('/admin/products/form_options');
            return response.data;
        } catch (error) {
            console.error('Failed to fetch form options', error);
            return null;
        }
    }
}));

