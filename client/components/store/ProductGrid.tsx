'use client';

import { useEffect } from 'react';
import { useProductStore } from '@/store/useProductStore';
import ProductCard from './ProductCard';
import styles from './ProductGrid.module.css';
import { Loader2 } from 'lucide-react';

export default function ProductGrid() {
    const { products, isLoading, error, fetchProducts } = useProductStore();

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    if (isLoading && products.length === 0) {
        return (
            <div className="flex justify-center items-center py-20 min-h-[400px]">
                <Loader2 className="animate-spin text-gray-400" size={32} />
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex justify-center items-center py-20 text-red-500 min-h-[400px]">
                Error: {error}
            </div>
        );
    }

    if (products.length === 0) {
        return (
            <div className="flex justify-center items-center py-20 text-gray-400 min-h-[400px]">
                No products found.
            </div>
        );
    }

    return (
        <div className={styles.grid}>
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
}
