'use client';

import styles from './CartDrawer.module.css';
import { useCart } from '@/context/CartContext';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import Button from './Button';
import Link from 'next/link';

export default function CartDrawer() {
    const {
        items,
        isCartOpen,
        closeCart,
        updateQuantity,
        removeFromCart,
        cartTotal
    } = useCart();

    if (!isCartOpen) return null;

    return (
        <div className={`${styles.overlay} ${isCartOpen ? styles.open : ''}`} onClick={closeCart}>
            <div className={styles.drawer} onClick={(e) => e.stopPropagation()}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Your Cart</h2>
                    <button className={styles.closeButton} onClick={closeCart}>
                        <X size={24} />
                    </button>
                </div>

                <div className={styles.items}>
                    {items.length === 0 ? (
                        <p className={styles.empty}>Your cart is empty.</p>
                    ) : (
                        items.map((item) => (
                            <div key={item.id} className={styles.item}>
                                <div className={styles.itemImage}>
                                    {item.image ? (
                                        <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    ) : (
                                        <div style={{ width: '100%', height: '100%', background: '#333' }} />
                                    )}
                                </div>
                                <div className={styles.itemDetails}>
                                    <div className={styles.itemTitle}>{item.title}</div>
                                    <div className={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</div>

                                    <div className={styles.controls}>
                                        <button
                                            className={styles.quantityBtn}
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        >
                                            <Minus size={14} />
                                        </button>
                                        <span className={styles.quantity}>{item.quantity}</span>
                                        <button
                                            className={styles.quantityBtn}
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        >
                                            <Plus size={14} />
                                        </button>

                                        <button
                                            className={styles.removeBtn}
                                            onClick={() => removeFromCart(item.id)}
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {items.length > 0 && (
                    <div className={styles.footer}>
                        <div className={styles.total}>
                            <span>Total</span>
                            <span className={styles.totalAmount}>${cartTotal.toFixed(2)}</span>
                        </div>
                        <Link href="/checkout" onClick={closeCart}>
                            <Button fullWidth>Checkout</Button>
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
