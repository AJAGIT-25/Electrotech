'use client';

import { useState } from 'react';
import styles from './checkout.module.css';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { useCart } from '@/context/CartContext';
import { CreditCard, MapPin, CheckCircle, Truck } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
    const { items, cartTotal, clearCart } = useCart();
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handlePlaceOrder = (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate payment processing
        setTimeout(() => {
            setIsProcessing(false);
            setIsSuccess(true);
            clearCart();
        }, 2000);
    };

    if (isSuccess) {
        return (
            <div className={styles.container}>
                <div className={styles.successContainer}>
                    <CheckCircle size={64} className={styles.successIcon} />
                    <h1 className={styles.title}>Order Placed Successfully!</h1>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                        Thank you for your purchase. Your order #ET-{Math.floor(Math.random() * 10000)} has been confirmed.
                    </p>
                    <Link href="/">
                        <Button variant="primary">Continue Shopping</Button>
                    </Link>
                </div>
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className={styles.container} style={{ textAlign: 'center' }}>
                <h1 className={styles.title}>Your cart is empty</h1>
                <Link href="/">
                    <Button variant="primary">Start Shopping</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Checkout</h1>

            <form className={styles.grid} onSubmit={handlePlaceOrder}>
                <div className={styles.leftColumn}>
                    <div className={styles.section}>
                        <h2 className={styles.sectionTitle}>
                            <MapPin size={20} /> Shipping Address
                        </h2>
                        <div className={styles.formGrid}>
                            <div className={styles.fullWidth}>
                                <Input label="Full Name" required placeholder="John Doe" />
                            </div>
                            <div className={styles.fullWidth}>
                                <Input label="Address" required placeholder="123 Tech Street" />
                            </div>
                            <Input label="City" required placeholder="Silicon Valley" />
                            <Input label="State" required placeholder="CA" />
                            <Input label="ZIP Code" required placeholder="94000" />
                            <Input label="Country" required placeholder="USA" />
                        </div>
                    </div>

                    <div className={styles.section}>
                        <h2 className={styles.sectionTitle}>
                            <CreditCard size={20} /> Payment Details
                        </h2>
                        <div className={styles.formGrid}>
                            <div className={styles.fullWidth}>
                                <Input label="Card Number" required placeholder="0000 0000 0000 0000" />
                            </div>
                            <Input label="Expiry Date" required placeholder="MM/YY" />
                            <Input label="CVC" required placeholder="123" />
                            <div className={styles.fullWidth}>
                                <Input label="Cardholder Name" required placeholder="John Doe" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.rightColumn}>
                    <div className={styles.summary}>
                        <h2 className={styles.sectionTitle}>Order Summary</h2>
                        <div className={styles.itemsList}>
                            {items.map((item) => (
                                <div key={item.id} className={styles.item}>
                                    <div className={styles.itemImage}>
                                        {item.image && <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                                    </div>
                                    <div className={styles.itemInfo}>
                                        <div className={styles.itemTitle}>{item.title}</div>
                                        <div className={styles.itemMeta}>Qty: {item.quantity}</div>
                                    </div>
                                    <div className={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</div>
                                </div>
                            ))}
                        </div>

                        <div className={styles.summaryRow}>
                            <span>Subtotal</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        <div className={styles.summaryRow}>
                            <span>Shipping</span>
                            <span>Free</span>
                        </div>
                        <div className={styles.totalRow}>
                            <span>Total</span>
                            <span style={{ color: 'var(--primary)' }}>${cartTotal.toFixed(2)}</span>
                        </div>

                        <Button
                            type="submit"
                            fullWidth
                            variant="primary"
                            style={{ marginTop: '2rem' }}
                            disabled={isProcessing}
                        >
                            {isProcessing ? 'Processing...' : 'Place Order'}
                        </Button>
                    </div>
                </div>
            </form>
        </div>
    );
}
