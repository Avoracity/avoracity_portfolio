"use client";

import Link from "next/link";
import styles from "../../../app/styles/logobtn.module.css";
import useScrollFadeIn from "../../hooks/useScrollFadeIn";

export default function Lividi() {
    const { elementRef, visible } = useScrollFadeIn(0.2);

    return (
        <section
            id="lividi"
            className="snap-section relative w-full h-[100dvh] overflow-hidden"
        >
            {/* Wallpaper */}
            <picture>
                <source
                    media="(max-width: 768px)"
                    srcSet="/lividibg-mobile.png"
                />

                <img
                    src="/lividibg.png"
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover object-center"
                />
            </picture>

            {/* Green Tarot Card Button */}
            <Link
                href="/"
                ref={elementRef}
                aria-label="Go to Lividi"
                className={`${styles.logoButton} ${
                    visible ? styles.visible : ""
                }`}
            >
                <div className={`${styles.tarotCard} ${styles.greenTheme}`}>
                    <div className={styles.cardInner}>

                        <span className={styles.cardNumber}>✧ IV ✧</span>

                        <div className={styles.logoContainer}>
                            <img
                                src="/lividiLogo.png"
                                alt="Lividi Logo"
                                className={styles.anyLogo}
                            />
                        </div>

                        <span className={styles.cardTitle}>
                            Mobile App
                        </span>

                        <span className={styles.cardSubtitle}>
                            HEALTH • CARE • COMPANION
                        </span>

                        <span className={styles.cardBottom}>
                            ✧
                        </span>

                    </div>
                </div>
            </Link>
        </section>
    );
}