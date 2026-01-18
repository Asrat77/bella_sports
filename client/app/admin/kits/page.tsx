'use client';

import { useProductStore } from '@/store/useProductStore';
import {
    Plus,
    Search,
    Filter,
    Edit2,
    Trash2,
    Eye,
    Tag,
    Calendar,
    Boxes,
    Upload,
} from 'lucide-react';
import styles from './page.module.css';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import AddKitModal from '@/components/admin/AddKitModal';
import ProductDetailModal from '@/components/admin/ProductDetailModal';

export default function KitsInventory() {
    const { products, deleteProduct, fetchProducts, fetchFormOptions, formOptions } = useProductStore();
    const [search, setSearch] = useState('');
    const [activeTab, setActiveTab] = useState<'products' | 'inventory' | 'transfers' | 'settings'>('products');
    const [mounted, setMounted] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [inventoryView, setInventoryView] = useState<'ADULT' | 'KIDS' | 'FOOTWEAR'>('ADULT');

    useEffect(() => {
        setMounted(true);
        fetchProducts();
        fetchFormOptions();
    }, [fetchProducts, fetchFormOptions]);

    if (!mounted) return null;

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        (p.club_name && p.club_name.toLowerCase().includes(search.toLowerCase()))
    );

    const tabs = [
        { id: 'products', label: 'Products' },
        { id: 'inventory', label: 'Inventory' },
        { id: 'transfers', label: 'Transfers' },
        { id: 'settings', label: 'Settings' }
    ] as const;

    const inventoryColumns = {
        'ADULT': ['S', 'M', 'L', 'XL', '2XL', '3XL'],
        'KIDS': ['16', '18', '20', '22', '24', '26', '28'],
        'FOOTWEAR': ['39', '40', '41', '42', '43', '44', '45']
    };

    return (
        <div className={styles.inventory}>
            <header className={styles.header}>
                <div className={styles.titleInfo}>
                    <h1>Kits Management</h1>
                    <p>{products.length} products total</p>
                </div>
                <button
                    className={`btn btn-primary ${styles.addBtn}`}
                    onClick={() => setIsModalOpen(true)}
                >
                    <Plus size={18} /> New Kit
                </button>
            </header>

            <div className={styles.tabs}>
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        className={`${styles.tabBtn} ${activeTab === tab.id ? styles.activeTab : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <AddKitModal
                isOpen={activeTab === 'products' && isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />

            <ProductDetailModal
                product={selectedProduct}
                onClose={() => setSelectedProduct(null)}
            />

            {activeTab === 'transfers' && (
                <div className={styles.transfersTab}>
                    <div className={styles.toolbar}>
                        <div className={styles.titleInfo}>
                            <h3>Stock Transfers</h3>
                            <p>History of stock movements between branches</p>
                        </div>
                        <button className="btn btn-primary">
                            <Plus size={18} /> New Transfer
                        </button>
                    </div>
                    <div className={styles.tableWrapper}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Product</th>
                                    <th>From</th>
                                    <th>To</th>
                                    <th>Size / Qty</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td colSpan={6} style={{ textAlign: 'center', padding: '100px', color: 'var(--text-muted)' }}>
                                        No recent transfers found.
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {activeTab === 'settings' && (
                <div className={styles.settingsTab}>
                    <div className={styles.settingsGrid}>
                        {[
                            { name: 'Clubs', count: 12, icon: <Tag size={20} /> },
                            { name: 'Seasons', count: 4, icon: <Calendar size={20} /> },
                            { name: 'Kit Categories', count: 3, icon: <Boxes size={20} /> },
                            { name: 'Product Categories', count: 2, icon: <Tag size={20} /> }
                        ].map(item => (
                            <div key={item.name} className={styles.settingsCard}>
                                <div className={styles.cardIcon}>{item.icon}</div>
                                <div className={styles.cardInfo}>
                                    <h4>{item.name}</h4>
                                    <p>{item.count} items</p>
                                </div>
                                <button className={styles.cardBtn}>Manage</button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === 'inventory' && (
                <div className={styles.inventoryTab}>
                    <div className={styles.toolbar}>
                        <div className={styles.searchBox}>
                            <Search size={16} />
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                        <div className={styles.filters}>
                            <select
                                className={styles.toolBtn}
                                value={inventoryView}
                                onChange={(e) => setInventoryView(e.target.value as any)}
                            >
                                <option value="ADULT">View: Adult Sizes</option>
                                <option value="KIDS">View: Kids Sizes</option>
                                <option value="FOOTWEAR">View: Footwear</option>
                            </select>
                            <select className={styles.toolBtn}>
                                <option>Main Warehouse</option>
                                <option>Bole Branch</option>
                            </select>
                        </div>
                    </div>

                    <div className={styles.tableWrapper}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Kit</th>
                                    {inventoryColumns[inventoryView].map(s => <th key={s} style={{ textAlign: 'center' }}>{s}</th>)}
                                    <th style={{ textAlign: 'right' }}>Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map(product => {
                                    const getStockAmount = (size: string) =>
                                        product.stock_levels?.find(sl => sl.size === size)?.quantity || 0;

                                    return (
                                        <tr key={product.id}>
                                            <td>
                                                <div className={styles.productCell}>
                                                    <div className={styles.thumb}>
                                                        <Image src={product.thumbnail_image_url || '/placeholder.png'} alt="" fill style={{ objectFit: 'contain' }} />
                                                    </div>
                                                    <div className={styles.nameGroup}>
                                                        <span className={styles.productName}>{product.name}</span>
                                                        <span className={styles.productId}>{product.club_name}</span>
                                                    </div>
                                                </div>
                                            </td>
                                            {inventoryColumns[inventoryView].map(size => (
                                                <td key={size} style={{ textAlign: 'center' }}>
                                                    <button className={styles.stockCellBtn}>
                                                        {getStockAmount(size)}
                                                    </button>
                                                </td>
                                            ))}
                                            <td style={{ textAlign: 'right' }} className={styles.mono}>
                                                {product.stock_levels?.reduce((sum, sl) => sum + sl.quantity, 0) || 0}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {activeTab === 'products' && (
                <>
                    <div className={styles.toolbar}>
                        <div className={styles.searchBox}>
                            <Search size={16} />
                            <input
                                type="text"
                                placeholder="Search kits by name or club..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                        <div className={styles.filters}>
                            <button className={styles.toolBtn}><Filter size={14} /> Filter</button>
                            <button className={styles.toolBtn}>Sort: Newest</button>
                        </div>
                    </div>

                    <div className={styles.tableWrapper}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th><input type="checkbox" /></th>
                                    <th>Kit Detail</th>
                                    <th>Club / Season</th>
                                    <th>Price</th>
                                    <th>Stock</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map((product) => (
                                    <tr key={product.id}>
                                        <td><input type="checkbox" /></td>
                                        <td>
                                            <div className={styles.productCell}>
                                                <div className={styles.thumb}>
                                                    <Image src={product.thumbnail_image_url || '/placeholder.png'} alt="" fill style={{ objectFit: 'contain' }} />
                                                </div>
                                                <div className={styles.nameGroup}>
                                                    <span className={styles.productName}>{product.name}</span>
                                                    <span className={styles.productId}>ID: {product.id.split('-')[0]}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span className={styles.tag}>{product.club_name} {product.season_name}</span>
                                        </td>
                                        <td className={styles.mono}>
                                            {product.price_formatted}
                                        </td>
                                        <td>
                                            <div className={styles.stockInfo}>
                                                <div className={styles.stockBar}>
                                                    <div className={styles.stockFill} style={{ width: '85%', background: '#4CAF50' }}></div>
                                                </div>
                                                <span>In Stock</span>
                                            </div>
                                        </td>
                                        <td>
                                            <span className={styles.statusDot}></span>
                                            Active
                                        </td>
                                        <td>
                                            <div className={styles.actions}>
                                                <button
                                                    className={styles.iconBtn}
                                                    title="View"
                                                    onClick={() => setSelectedProduct(product)}
                                                >
                                                    <Eye size={16} />
                                                </button>
                                                <button className={styles.iconBtn} title="Edit"><Edit2 size={16} /></button>
                                                <button
                                                    className={`${styles.iconBtn} ${styles.danger}`}
                                                    title="Delete"
                                                    onClick={() => {
                                                        if (confirm('Are you sure you want to delete this kit?')) {
                                                            deleteProduct(product.id);
                                                        }
                                                    }}
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </div>
    );
}
