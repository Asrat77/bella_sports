'use client';

import { useState, useEffect } from 'react';
import { X, Calendar, Tag, DollarSign, Edit2, Trash2, Boxes } from 'lucide-react';
import styles from './ProductDetailModal.module.css';
import { Product } from '@/types';
import Image from 'next/image';

interface ProductDetailModalProps {
    product: Product | null;
    onClose: () => void;
}

export default function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
    const [activeTab, setActiveTab] = useState<'details' | 'images' | 'inventory' | 'history'>('details');

    // Lock body scroll when modal is open
    useEffect(() => {
        if (product) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [product]);

    if (!product) return null;

    const tabs = [
        { id: 'details', label: 'Details' },
        { id: 'images', label: 'Images' },
        { id: 'inventory', label: 'Inventory' },
        { id: 'history', label: 'History' }
    ] as const;

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <header className={styles.header}>
                    <div className={styles.titleGroup}>
                        <h2>Kit <span className="text-accent">Details</span></h2>
                        <span className={styles.id}>ID: {product.id}</span>
                    </div>
                    <button onClick={onClose} className={styles.closeBtn}>
                        <X size={20} />
                    </button>
                </header>

                <nav className={styles.tabs}>
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            className={`${styles.tabBtn} ${activeTab === tab.id ? styles.activeTab : ''}`}
                            onClick={() => setActiveTab(tab.id as any)}
                        >
                            {tab.label}
                        </button>
                    ))}
                </nav>

                <div className={styles.content}>
                    {activeTab === 'details' && (
                        <div className={styles.mainGrid}>
                            <div className={styles.imageSection}>
                                <div className={styles.mainImage}>
                                    <Image
                                        src={product.thumbnail_image_url || '/placeholder.png'}
                                        alt={product.name}
                                        fill
                                        style={{ objectFit: 'contain' }}
                                    />
                                </div>
                            </div>

                            <div className={styles.detailsSection}>
                                <h3 className={styles.productName}>{product.name}</h3>
                                <div className={styles.metaGrid}>
                                    <div className={styles.metaItem}>
                                        <Tag size={16} />
                                        <div>
                                            <label>Club / Season</label>
                                            <p>{product.club_name || 'N/A'} - {product.season_name || 'N/A'}</p>
                                        </div>
                                    </div>
                                    <div className={styles.metaItem}>
                                        <DollarSign size={16} />
                                        <div>
                                            <label>Base Price</label>
                                            <p className={styles.price}>{product.price_formatted}</p>
                                        </div>
                                    </div>
                                    <div className={styles.metaItem}>
                                        <Boxes size={16} />
                                        <div>
                                            <label>Customization</label>
                                            <p>{product.customization_price_formatted || 'N/A'}</p>
                                        </div>
                                    </div>
                                    <div className={styles.metaItem}>
                                        <Calendar size={16} />
                                        <div>
                                            <label>Last Updated</label>
                                            <p>{new Date().toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className={styles.description}>
                                    <label>Description</label>
                                    <p>{product.description || 'No description available for this kit.'}</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'images' && (
                        <div className={styles.imagesTab}>
                            <div className={styles.imageGrid}>
                                <div className={styles.imageBox}>
                                    <label>Front Pattern</label>
                                    <div className={styles.imageWrapper}>
                                        <Image src={product.thumbnail_image_url || '/placeholder.png'} alt="Front" fill style={{ objectFit: 'contain' }} />
                                    </div>
                                </div>
                                <div className={styles.imageBox}>
                                    <label>Back Pattern</label>
                                    <div className={styles.imageWrapper}>
                                        <Image src={product.back_image_url || '/placeholder.png'} alt="Back" fill style={{ objectFit: 'contain' }} />
                                    </div>
                                </div>
                            </div>
                            <div className={styles.gallerySection}>
                                <label>Gallery Images</label>
                                <div className={styles.galleryGrid}>
                                    {product.gallery_image_urls?.map((url, i) => (
                                        <div key={i} className={styles.galleryItem}>
                                            <Image src={url} alt={`G${i}`} fill style={{ objectFit: 'cover' }} />
                                        </div>
                                    ))}
                                    {(!product.gallery_image_urls || product.gallery_image_urls.length === 0) && (
                                        <p className={styles.placeholderText}>No gallery images uploaded.</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'inventory' && (
                        <div className={styles.inventoryTab}>
                            <div className={styles.stockSummary}>
                                <div className={styles.summaryItem}>
                                    <label>Total Stock</label>
                                    <span className={styles.summaryValue}>
                                        {product.stock_levels?.reduce((sum, sl) => sum + sl.quantity, 0) || 0}
                                    </span>
                                </div>
                            </div>
                            <div className={styles.detailedStock}>
                                <label>Stock by Size</label>
                                <div className={styles.sizeGrid}>
                                    {['S', 'M', 'L', 'XL', 'XXL'].map(size => {
                                        const qty = product.stock_levels?.find(sl => sl.size === size)?.quantity || 0;
                                        return (
                                            <div key={size} className={styles.sizeItem}>
                                                <span className={styles.sizeLabel}>{size}</span>
                                                <span className={`${styles.sizeValue} ${qty < 5 ? styles.lowStock : ''}`}>{qty}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'history' && (
                        <div className={styles.historyTab}>
                            <p className={styles.placeholderText}>Transaction history coming soon.</p>
                        </div>
                    )}
                </div>

                <footer className={styles.footer}>
                    <div className={styles.btnGroup}>
                        <button className="btn btn-secondary" onClick={onClose}>Close</button>
                        <button className="btn btn-primary" onClick={() => { }}>
                            <Edit2 size={16} /> Edit Kit
                        </button>
                    </div>
                </footer>
            </div>
        </div>
    );
}
