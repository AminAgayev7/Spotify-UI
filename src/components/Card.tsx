import styles from "./Card.module.css";

type CardProps = {
    title: string;
    subtitle: string;
    delay?: number;
    src: string
};

export default function Card({
    title,
    subtitle,
    delay = 0,
    src
}: CardProps) {
    return (
        <div
            className={`${styles.card} animate-scaleIn`}
            style={{ animationDelay: `${delay}ms`, opacity: 0 }}
        >
            <img src={src}  className={styles.image} />
            <p className={styles.title}>{title}</p>
            <p className={styles.subtitle}>{subtitle}</p>
        </div>
    );
}