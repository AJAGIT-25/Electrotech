'use client';

import Link from 'next/link';
import styles from './Navbar.module.css';
import { Cpu, ShoppingCart, Menu, X } from 'lucide-react';
import Button from './Button';
import { useCart } from '@/context/CartContext';
import { useState } from 'react';

export default function Navbar() {
  const { cartCount, openCart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className={styles.navbar}>
      <div className={styles.navHeader}>
        <Link href="/" className={styles.logo}>
          <Cpu size={24} />
          <span>ElectroTech</span>
        </Link>
        <button className={styles.hamburger} onClick={toggleMenu} aria-label="Toggle menu">
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div className={`${styles.navContent} ${isMenuOpen ? styles.open : ''}`}>
        <div className={styles.navLinks}>
          <Link href="/" className={styles.link} onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link href="/contact" className={styles.link} onClick={() => setIsMenuOpen(false)}>Contact Us</Link>
        </div>

        <div className={styles.authButtons}>
          <Button variant="ghost" style={{ position: 'relative' }} onClick={() => { openCart(); setIsMenuOpen(false); }}>
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span style={{
                position: 'absolute',
                top: -5,
                right: -5,
                backgroundColor: 'var(--accent)',
                color: 'white',
                borderRadius: '50%',
                width: '18px',
                height: '18px',
                fontSize: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {cartCount}
              </span>
            )}
          </Button>
          <Link href="/login" onClick={() => setIsMenuOpen(false)}>
            <Button variant="outline">Login</Button>
          </Link>
          <Link href="/register" onClick={() => setIsMenuOpen(false)}>
            <Button variant="primary">Sign Up</Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
