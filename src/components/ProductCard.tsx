'use client';

import styles from './ProductCard.module.css';
import Button from './Button';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
    id: number;
    title: string;
    price: string;
    category: string;
    image?: string;
}

export default function ProductCard({ id, title, price, category, image }: ProductCardProps) {
    const { addToCart } = useCart();

    const handleAddToCart = () => {
        // Convert price string "$24.99" to number 24.99
        const numericPrice = parseFloat(price.replace('$', ''));
        addToCart({ id, title, price: numericPrice, image });
    };

    return (
        <div className={styles.card}>
            <div className={styles.imageContainer}>
                {image ? (
                    <img src={image} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                    <span>Product Image</span>
                )}
            </div>
            <div className={styles.content}>
                <span className={styles.category}>{category}</span>
                <h3 className={styles.title}>{title}</h3>
                <div className={styles.price}>{price}</div>
                <Button fullWidth onClick={handleAddToCart}>
                    <ShoppingCart size={18} />
                    Add to Cart
                </Button>
            </div>
        </div>
    );
}
