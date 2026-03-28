import styles from "./Skeleton.module.css";

type SkeletonProps = {
    count?: number;
};

export default function Skeleton({ count = 3 }: SkeletonProps) {
    return (
        <>
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className={styles.card}>
                    <div className={`${styles.skeleton} ${styles.image}`} />
                    <div className={`${styles.skeleton} ${styles.title}`} />
                    <div className={`${styles.skeleton} ${styles.subtitle}`} />
                </div>
            ))}
        </>
    );
}