'use client';

import { useParams, useRouter } from 'next/navigation';
import { Sidebar } from '@/components/layout';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useCartStore } from '@/store/useCartStore';
import styles from './page.module.css';
import api from '@/lib/api';
import { Product } from '@/types';
import { Loader2 } from 'lucide-react';

export default function ProductDetailPage() {
    const params = useParams();
    const id = params.id as string;
    const router = useRouter();

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [selectedSize, setSelectedSize] = useState('');
    const [personalize, setPersonalize] = useState(false);
    const [customName, setCustomName] = useState('');
    const [customNumber, setCustomNumber] = useState('');
    const { addItem, toggleCart } = useCartStore();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await api.get(`/products/${id}`);
                setProduct(response.data);

                // Select first available size by default
                const firstAvailable = response.data.stock_levels?.find((s: any) => s.quantity > 0);
                if (firstAvailable) {
                    setSelectedSize(firstAvailable.size);
                }
            } catch (err) {
                console.error('Failed to fetch product', err);
                setError('Product not found or unavailable');
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchProduct();
        }
    }, [id]);

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader2 className="animate-spin text-gray-400" size={32} />
            </div>
        );
    }

    if (!product || error) {
        return (
            <div className={styles.errorContainer}>
                <h1>Product Not Found</h1>
                <Link href="/store" className="btn btn-primary">Back to Store</Link>
            </div>
        );
    }

    // Calculations (prices are in cents)
    const basePrice = product.price / 100;
    const customizationPrice = product.customization_price / 100;
    const currentPrice = basePrice + (personalize ? customizationPrice : 0);

    const handleAddToCart = () => {
        if (!selectedSize) {
            alert('Please select a size');
            return;
        }

        addItem({
            productId: product.id,
            name: product.name,
            price: currentPrice, // Store expects number (assuming ETB unit based on mock)
            image: product.thumbnail_image_url || '/placeholder.png', // Fallback
            size: selectedSize,
            customization: personalize ? { name: customName, number: customNumber } : undefined,
        });
        toggleCart(true);
    };

    return (
        <div className={styles.pageWrapper}>
            <Sidebar />
            <main className={styles.main}>
                <div className="container">
                    <button onClick={() => router.back()} className={styles.backButton}>
                        ← Back to Store
                    </button>

                    <div className={styles.detailGrid}>
                        {/* Left: Image Gallery */}
                        <div className={styles.imageSection}>
                            <div className={styles.mainImageContainer}>
                                <Image
                                    src={
                                        personalize && product.back_image_url
                                            ? product.back_image_url
                                            : (product.thumbnail_image_url || '/placeholder.png')
                                    }
                                    alt={product.name}
                                    fill
                                    className={styles.mainImage}
                                    priority
                                    style={{ objectFit: 'contain' }}
                                />

                                {/* Live Preview Overlay (Upper Back) */}
                                {personalize && (customName || customNumber) && (
                                    <div className={`${styles.customPreview} ${personalize ? styles.showBack : ''}`}>
                                        <div className={styles.previewName}>{customName}</div>
                                        <div className={styles.previewNumber}>{customNumber}</div>
                                    </div>
                                )}
                            </div>

                            {/* Thumbnails (Gallery) */}
                            {product.gallery_image_urls && product.gallery_image_urls.length > 0 && (
                                <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
                                    {[product.thumbnail_image_url, product.back_image_url, ...product.gallery_image_urls].filter(Boolean).map((url, i) => (
                                        <div key={i} className="relative w-16 h-16 border rounded cursor-pointer shrink-0">
                                            <Image
                                                src={url!}
                                                alt="Gallery"
                                                fill
                                                style={{ objectFit: 'cover' }}
                                            />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Right: Info & Options */}
                        <div className={styles.infoSection}>
                            <div className={styles.header}>
                                <span className={styles.category}>{product.club_name || product.season_name}</span>
                                <h1 className={styles.title}>{product.name}</h1>
                                <div className={styles.price}>{currentPrice.toLocaleString()} ETB</div>
                            </div>

                            <div className={styles.description}>
                                <p>{product.description}</p>
                            </div>

                            {/* Size Selection */}
                            <div className={styles.optionGroup}>
                                <h3 className={styles.optionLabel}>Select Size</h3>
                                <div className={styles.sizeGrid}>
                                    {product.stock_levels?.map((level) => {
                                        const disabled = level.quantity <= 0;
                                        return (
                                            <button
                                                key={level.size}
                                                disabled={disabled}
                                                className={`${styles.sizeButton} ${selectedSize === level.size ? styles.selectedSize : ''} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                                                onClick={() => !disabled && setSelectedSize(level.size)}
                                            >
                                                {level.size}
                                            </button>
                                        );
                                    })}
                                </div>
                                {product.stock_levels && product.stock_levels.every(l => l.quantity === 0) && (
                                    <p className="text-red-500 text-sm mt-2">Out of stock</p>
                                )}
                            </div>

                            {/* Personalization */}
                            <div className={styles.optionGroup}>
                                <div className={styles.personalizeHeader}>
                                    <h3 className={styles.optionLabel}>Personalization</h3>
                                    <label className={styles.toggle}>
                                        <input
                                            type="checkbox"
                                            checked={personalize}
                                            onChange={(e) => setPersonalize(e.target.checked)}
                                        />
                                        <span className={styles.slider}></span>
                                    </label>
                                </div>

                                {personalize && (
                                    <div className={styles.personalizeFields}>
                                        <div className={styles.inputField}>
                                            <label>Name</label>
                                            <input
                                                type="text"
                                                maxLength={12}
                                                placeholder="e.g. SALAH"
                                                value={customName}
                                                onChange={(e) => setCustomName(e.target.value.toUpperCase())}
                                            />
                                        </div>
                                        <div className={styles.inputField}>
                                            <label>Number</label>
                                            <input
                                                type="text"
                                                maxLength={2}
                                                placeholder="11"
                                                value={customNumber}
                                                onChange={(e) => setCustomNumber(e.target.value.replace(/\D/g, ''))}
                                            />
                                        </div>
                                        <p className={styles.hint}>+{customizationPrice} ETB for customization</p>
                                    </div>
                                )}
                            </div>

                            {/* Actions */}
                            <div className={styles.actions}>
                                <button
                                    className={`btn btn-primary ${styles.addToCart}`}
                                    onClick={handleAddToCart}
                                    disabled={!selectedSize}
                                >
                                    Add to Cart — {currentPrice.toLocaleString()} ETB
                                </button>
                            </div>

                            {/* Shipping info */}
                            <div className={styles.shippingInfo}>
                                <span>🚚 Fast Delivery in Addis Ababa (24h)</span>
                                <span>🛡️ 100% Authentic Product</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
