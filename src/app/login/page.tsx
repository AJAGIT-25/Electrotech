import styles from './login.module.css';
import Input from '@/components/Input';
import Button from '@/components/Button';
import Link from 'next/link';

export default function LoginPage() {
    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h1 className={styles.title}>Welcome Back</h1>
                <form className={styles.form}>
                    <Input label="Email" type="email" placeholder="your@email.com" />
                    <Input label="Password" type="password" placeholder="••••••••" />
                    <Button type="submit" fullWidth>Sign In</Button>
                </form>
                <p className={styles.footer}>
                    Don't have an account? <Link href="/register" className={styles.link}>Sign Up</Link>
                </p>
            </div>
        </div>
    );
}
