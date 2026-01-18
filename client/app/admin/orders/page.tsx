'use client';

import { useOrderStore } from '@/store/useOrderStore';
import {
    Search,
    Filter,
    Eye,
    Truck,
    ShoppingBag,
    ArrowUpRight,
    Calendar,
    Loader2
} from 'lucide-react';
import styles from './page.module.css';
import { useState, useEffect } from 'react';
import OrderDetailModal from '@/components/admin/OrderDetailModal';

const STATUS_OPTIONS = ['pending', 'confirmed', 'delivered', 'cancelled'];

export default function AdminOrders() {
    const { orders, updateOrder, fetchOrders, isLoading } = useOrderStore();
    const [search, setSearch] = useState('');
    const [mounted, setMounted] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState<any | null>(null);

    useEffect(() => {
        setMounted(true);
        fetchOrders();
    }, [fetchOrders]);

    if (!mounted) return null;

    const filtered = orders.filter(o => {
        const term = search.toLowerCase();
        return o.id.toLowerCase().includes(term) ||
            o.tracking_code.toLowerCase().includes(term) ||
            (o.customer_name && o.customer_name.toLowerCase().includes(term));
    });

    return (
        <div className={styles.orders}>
            <header className={styles.header}>
                <div className={styles.titleInfo}>
                    <h1>Store Orders</h1>
                    <p>{orders.length} orders total</p>
                </div>
                <div className={styles.headerActions}>
                    <button className={styles.exportBtn}>Export CSV</button>
                </div>
            </header>

            <div className={styles.toolbar}>
                <div className={styles.searchBox}>
                    <Search size={16} />
                    <input
                        type="text"
                        placeholder="Search by ID or customer name..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className={styles.filters}>
                    <button className={styles.toolBtn} onClick={() => fetchOrders(1, 'pending')}><Filter size={14} /> Pending Only</button>
                    <button className={styles.toolBtn} onClick={() => fetchOrders(1)}><Filter size={14} /> All</button>
                </div>
            </div>

            {isLoading && orders.length === 0 ? (
                <div className="flex justify-center py-20">
                    <Loader2 className="animate-spin text-gray-400" size={32} />
                </div>
            ) : (
                <div className={styles.tableWrapper}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>OrderID</th>
                                <th>Customer</th>
                                <th>Date</th>
                                <th>Items</th>
                                <th>Price</th>
                                <th>Delivery</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((order) => (
                                <tr key={order.id}>
                                    <td className={styles.mono}>
                                        <div className={styles.idCell}>
                                            <span>{order.tracking_code}</span>
                                            <ArrowUpRight size={12} className={styles.linkIcon} />
                                        </div>
                                    </td>
                                    <td>
                                        <div className={styles.customerCell}>
                                            <div className={styles.avatar}>
                                                {(order.customer_name?.[0] || 'U').toUpperCase()}
                                            </div>
                                            <div className={styles.customerInfo}>
                                                <span className={styles.customerName}>{order.customer_name || 'N/A'}</span>
                                                <span className={styles.customerPhone}>{order.customer_phone}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div className={styles.dateCell}>
                                            <Calendar size={12} />
                                            <span>{new Date(order.created_at || '').toLocaleDateString()}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <div className={styles.itemsCell}>
                                            <span className={styles.itemCount}>{order.order_items?.length || 0} Items</span>
                                        </div>
                                    </td>
                                    <td className={styles.mono}>
                                        {order.total_formatted}
                                    </td>
                                    <td>
                                        <div className={styles.methodCell}>
                                            {order.delivery_method === 'pickup' ? (
                                                <><ShoppingBag size={14} /> Pickup</>
                                            ) : (
                                                <><Truck size={14} /> Door</>
                                            )}
                                        </div>
                                    </td>
                                    <td>
                                        <select
                                            className={`${styles.select} ${styles[order.status.toLowerCase()] || ''}`}
                                            value={order.status}
                                            onChange={(e) => updateOrder(order.id, { status: e.target.value as any })}
                                        >
                                            {STATUS_OPTIONS.map(opt => (
                                                <option key={opt} value={opt}>{opt.charAt(0).toUpperCase() + opt.slice(1)}</option>
                                            ))}
                                        </select>
                                    </td>
                                    <td>
                                        <button
                                            className={styles.iconBtn}
                                            title="View Details"
                                            onClick={() => setSelectedOrder(order)}
                                        >
                                            <Eye size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <OrderDetailModal
                        order={selectedOrder}
                        onClose={() => setSelectedOrder(null)}
                        onStatusUpdate={(id, status) => {
                            updateOrder(id, { status });
                            setSelectedOrder((prev: any) => prev ? { ...prev, status } : null);
                        }}
                    />
                    {filtered.length === 0 && (
                        <div className={styles.empty}>
                            <Search size={48} className={styles.emptyIcon} />
                            <h3>No orders found</h3>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
