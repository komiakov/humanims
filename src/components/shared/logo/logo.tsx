import Link from "next/link";
import styles from './logo.module.css'

export default function Logo() {
    return (
        <Link href={"#"} className={styles.logo}>
            <span className={`${styles.logo__icon} ft-h1`}>h.</span>
            <span className={`${styles.logo__text} ft-h1`}>human.ims</span>
        </Link>
    )
}