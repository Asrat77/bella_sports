'use client';

import { useState, useRef, useEffect } from 'react';
import { X, User, Phone, MapPin, Truck, ShoppingBag, Calendar } from 'lucide-react';
import styles from './OrderDetailModal.module.css';
import { Order } from '@/types';
import Image from 'next/image';

interface OrderDetailModalProps {
    order: Order | null;
    onClose: () => void;
    onStatusUpdate: (id: string, status: Order['status']) => void;
}

export default function OrderDetailModal({ order, onClose, onStatusUpdate }: OrderDetailModalProps) {
    // Lock body scroll when modal is open
    useEffect(() => {
        if (order) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [order]);

    if (!order) return null;

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <header className={styles.header}>
                    <div className={styles.titleGroup}>
                        <h2>Order <span className="text-accent">{order.tracking_code}</span></h2>
                        <span className={styles.date}>
                            <Calendar size={14} />
                            {new Date(order.created_at).toLocaleDateString()}
                        </span>
                    </div>
                    <button onClick={onClose} className={styles.closeBtn}>
                        <X size={20} />
                    </button>
                </header>

                <div className={styles.content}>
                    {/* Customer Info */}
                    <section className={styles.section}>
                        <h3>Customer Information</h3>
                        <div className={styles.infoGrid}>
                            <div className={styles.infoRow}>
                                <User size={16} />
                                <div>
                                    <label>Full Name</label>
                                    <p>{order.customer_name}</p>
                                </div>
                            </div>
                            <div className={styles.infoRow}>
                                <Phone size={16} />
                                <div>
                                    <label>Phone Number</label>
                                    <p>{order.customer_phone}</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Delivery Info */}
                    <section className={styles.section}>
                        <h3>Delivery Details</h3>
                        <div className={styles.deliveryCard}>
                            <div className={styles.method}>
                                {order.delivery_method === 'pickup' ? <ShoppingBag size={18} /> : <Truck size={18} />}
                                <span>{order.delivery_method === 'pickup' ? 'Self Pickup' : 'Door Delivery'}</span>
                            </div>
                            <p className={styles.address}>
                                <MapPin size={16} />
                                {order.delivery_method === 'pickup'
                                    ? `Branch: ${order.branch?.name || 'N/A'}`
                                    : `${order.area}, ${order.landmark} (House: ${order.house_number || 'N/A'})`
                                }
                            </p>
                        </div>
                    </section>

                    {/* Items */}
                    <section className={styles.section}>
                        <h3>Items Ordered</h3>
                        <div className={styles.itemList}>
                            {order.order_items?.map((item, idx) => (
                                <div key={idx} className={styles.itemRow}>
                                    <div className={styles.thumb}>
                                        <Image src={item.product_image_url || '/placeholder.png'} alt="" fill style={{ objectFit: 'contain' }} />
                                    </div>
                                    <div className={styles.itemMeta}>
                                        <p className={styles.itemName}>{item.product_name}</p>
                                        <p className={styles.itemDetails}>
                                            Size: {item.size} | Qty: {item.quantity}
                                            {item.customization_name && ` | ${item.customization_name} #${item.customization_number}`}
                                        </p>
                                    </div>
                                    <span className={styles.itemPrice}>{item.line_total_formatted}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Total */}
                    <div className={styles.totalRow}>
                        <span>Total Amount</span>
                        <span className={styles.totalValue}>{order.total_formatted}</span>
                    </div>

                    {/* Status Management */}
                    <div className={styles.statusActions}>
                        <label>Update Status</label>
                        <div className={styles.btnGroup}>
                            {['pending', 'confirmed', 'delivered', 'cancelled'].map((status) => (
                                <button
                                    key={status}
                                    className={`${styles.statusBtn} ${order.status === status ? styles.active : ''}`}
                                    onClick={() => onStatusUpdate(order.id, status as Order['status'])}
                                >
                                    {status.charAt(0).toUpperCase() + status.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
