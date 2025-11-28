import styles from './contact.module.css';
import Input from '@/components/Input';
import Button from '@/components/Button';

export default function ContactPage() {
    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Contact Us</h1>
            <form className={styles.form}>
                <Input label="Name" placeholder="Your Name" />
                <Input label="Email" type="email" placeholder="your@email.com" />
                <Input label="Subject" placeholder="How can we help?" />

                <div className={styles.textareaContainer}>
                    <label className={styles.label}>Message</label>
                    <textarea className={styles.textarea} placeholder="Write your message here..." />
                </div>

                <Button type="submit" fullWidth>Send Message</Button>
            </form>
        </div>
    );
}
