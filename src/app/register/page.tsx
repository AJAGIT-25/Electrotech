import styles from './register.module.css';
import Input from '@/components/Input';
import Button from '@/components/Button';
import Link from 'next/link';

export default function RegisterPage() {
    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h1 className={styles.title}>Create Account</h1>
                <form className={styles.form}>
                    <Input label="Full Name" placeholder="John Doe" />
                    <Input label="Email" type="email" placeholder="your@email.com" />
                    <Input label="Password" type="password" placeholder="••••••••" />
                    <Input label="Confirm Password" type="password" placeholder="••••••••" />
                    <Button type="submit" fullWidth>Sign Up</Button>
                </form>
                <p className={styles.footer}>
                    Already have an account? <Link href="/login" className={styles.link}>Login</Link>
                </p>
            </div>
        </div>
    );
}
