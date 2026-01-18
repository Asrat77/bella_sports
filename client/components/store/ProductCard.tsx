import Image from 'next/image';
import Link from 'next/link';
import { Product, BadgeType } from '@/types';
import styles from './ProductCard.module.css';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <Link href={`/store/${product.id}`} className={styles.card}>
            <div className={styles.imageContainer}>
                {/* Badges */}
                {product.badges?.includes(BadgeType.NEW) && <span className={`${styles.badge} ${styles.badgeNew}`}>New</span>}
                {product.badges?.includes(BadgeType.BEST_SELLER) && <span className={`${styles.badge} ${styles.badgeHot}`}>Best Seller</span>}
                {product.badges?.includes(BadgeType.SALE) && <span className={`${styles.badge} ${styles.badgeHot}`}>Sale</span>}

                {/* Product Image */}
                <div className={styles.imageWrapper}>
                    <Image
                        src={product.thumbnail_image_url || '/placeholder.png'}
                        alt={product.name}
                        fill
                        className={styles.productImage}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        style={{ objectFit: 'contain' }}
                    />
                </div>
            </div>

            <div className={styles.details}>
                <span className={styles.league}>{product.club_name || product.season_name}</span>
                <h3 className={styles.name}>{product.name}</h3>
                <div className={styles.footer}>
                    <span className={styles.price}>{product.price_formatted}</span>
                    <span className={styles.action}>Customize →</span>
                </div>
            </div>
        </Link>
    );
}
