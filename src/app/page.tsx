import styles from './page.module.css';
import ProductCard from '@/components/ProductCard';
import Button from '@/components/Button';
import Link from 'next/link';

export default function Home() {
  const featuredProducts = [
    { id: 1, title: 'Arduino Uno R3', price: '$24.99', category: 'Microcontrollers', image: '/images/arduino.svg' },
    { id: 2, title: 'Raspberry Pi 4', price: '$45.00', category: 'Single Board Computers', image: '/images/raspberry-pi.svg' },
    { id: 3, title: 'ESP32 Dev Module', price: '$8.50', category: 'IoT', image: '/images/esp32.svg' },
    { id: 4, title: 'OLED Display 0.96"', price: '$5.99', category: 'Displays', image: '/images/oled.svg' },
  ];

  const newArrivals = [
    { id: 5, title: 'Servo Motor SG90', price: '$2.50', category: 'Motors' },
    { id: 6, title: 'Ultrasonic Sensor', price: '$1.99', category: 'Sensors' },
    { id: 7, title: 'Breadboard 830', price: '$3.99', category: 'Prototyping' },
    { id: 8, title: 'Jumper Wires Set', price: '$4.50', category: 'Accessories' },
  ];

  return (
    <div>
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>Build the Future</h1>
        <p className={styles.heroSubtitle}>
          Premium electronic components for hobbyists, engineers, and creators.
        </p>
        <Link href="/register">
          <Button variant="primary">Get Started</Button>
        </Link>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Featured Components</h2>
        <div className={styles.grid}>
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              title={product.title}
              price={product.price}
              category={product.category}
              image={product.image}
            />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>New Arrivals</h2>
        <div className={styles.grid}>
          {newArrivals.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              title={product.title}
              price={product.price}
              category={product.category}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
