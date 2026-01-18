'use client';

import { useEffect } from 'react';
import { useProductStore } from '@/store/useProductStore';
import styles from './FilterSidebar.module.css';

export default function FilterSidebar() {
    const { filters, activeFilters, setFilter, fetchFilters } = useProductStore();

    useEffect(() => {
        fetchFilters();
    }, [fetchFilters]);

    if (!filters) {
        return (
            <aside className={styles.sidebar}>
                <div className={styles.section}>
                    <div className="h-6 bg-gray-200 rounded animate-pulse w-24 mb-4"></div>
                    <div className="space-y-3">
                        <div className="h-8 bg-gray-100 rounded animate-pulse"></div>
                        <div className="h-8 bg-gray-100 rounded animate-pulse"></div>
                    </div>
                </div>
            </aside>
        );
    }

    return (
        <aside className={styles.sidebar}>
            {/* Clubs Filter */}
            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Clubs</h3>
                <ul className={styles.list}>
                    <li className={styles.item}>
                        <button
                            className={`${styles.button} ${!activeFilters.club_id ? styles.active : ''}`}
                            onClick={() => setFilter('club_id', undefined)}
                        >
                            All Clubs
                        </button>
                    </li>
                    {filters.clubs?.map((club) => (
                        <li key={club.id} className={styles.item}>
                            <button
                                className={`${styles.button} ${activeFilters.club_id === club.id ? styles.active : ''}`}
                                onClick={() => setFilter('club_id', club.id)}
                            >
                                {club.name}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Kit Category Filter */}
            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Category</h3>
                <ul className={styles.list}>
                    {filters.kit_categories?.map((cat) => (
                        <li key={cat.id} className={styles.item}>
                            <button
                                className={`${styles.button} ${activeFilters.kit_category_id === cat.id ? styles.active : ''}`}
                                onClick={() => setFilter('kit_category_id', activeFilters.kit_category_id === cat.id ? undefined : cat.id)}
                            >
                                {cat.name}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Kit Type Filter */}
            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Type</h3>
                <div className="flex gap-2 flex-wrap">
                    {filters.kit_types?.map((type) => (
                        <button
                            key={type.id}
                            className={`px-3 py-1 rounded-full text-sm border transition-all ${activeFilters.kit_type_id === type.id
                                ? 'bg-black text-white border-black'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-black'
                                }`}
                            onClick={() => setFilter('kit_type_id', activeFilters.kit_type_id === type.id ? undefined : type.id)}
                        >
                            {type.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Sort (Static for now as API didn't explicit sort params in docs, but maybe later) */}
            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Sort By</h3>
                <select className={styles.select}>
                    <option>Newest Arrivals</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Best Selling</option>
                </select>
            </div>
        </aside>
    );
}
