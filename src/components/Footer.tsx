import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.content}>
                <div className={styles.column}>
                    <h3>ElectroTech</h3>
                    <p>Your premium source for electronic components.</p>
                </div>
                <div className={styles.column}>
                    <h3>Shop</h3>
                    <ul>
                        <li><Link href="/">All Products</Link></li>
                        <li><Link href="/">New Arrivals</Link></li>
                        <li><Link href="/">Deals</Link></li>
                    </ul>
                </div>
                <div className={styles.column}>
                    <h3>Support</h3>
                    <ul>
                        <li><Link href="/contact">Contact Us</Link></li>
                        <li><Link href="/">FAQ</Link></li>
                        <li><Link href="/">Shipping</Link></li>
                    </ul>
                </div>
            </div>
            <div className={styles.copyright}>
                &copy; {new Date().getFullYear()} ElectroTech. All rights reserved.
            </div>
        </footer>
    );
}
