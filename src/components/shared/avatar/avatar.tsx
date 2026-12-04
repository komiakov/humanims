import styles from './avatar.module.css'

type AvatarProps = {
    firstName: string
    lastName: string
}

export default function Avatar({ firstName, lastName }: AvatarProps) {
    const names = [firstName.trim(), lastName.trim()].filter(Boolean)
    const initials = names.map((name) => Array.from(name)[0]).join('').toUpperCase()

    return (
        <span className={`${styles.avatar} ft-h4`} role="img" aria-label={names.join(' ') || 'UU'}>
            {initials}
        </span>
    )
}
