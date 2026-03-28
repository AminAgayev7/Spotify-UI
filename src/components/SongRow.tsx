"use client";

import { useState } from "react";
import styles from "./SongRow.module.css";

type SongRowProps = {
    index: number;
    title: string;
    artist: string;
    duration: string;
    isActive?: boolean;
    onPlay?: () => void;
    src: string;
};

export default function SongRow({
    index,
    title,
    artist,
    duration,
    isActive = false,
    onPlay,
    src
}: SongRowProps) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className={`${styles.row} ${isActive ? styles.active : ""} animate-fadeIn`}
            style={{ animationDelay: `${index * 80}ms`, opacity: 0 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={onPlay}
        >

            <img src={src}className={styles.thumbnail} />

            

            <div style={{ width: 20, textAlign: "center", position: "relative" }}>
                {isHovered ? null : (
                    <span className={styles.index}>{index}</span>
                )}
            </div>


            <div className={styles.info}>
                <span className={styles.title}>{title}</span>
                <span className={styles.artist}>{artist}</span>
            </div>


            <span className={styles.duration}>{duration}</span>
        </div>
    );
}