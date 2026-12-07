"use client";

import Link from "next/link";
import styles from "../../../app/styles/logobtn.module.css";
import useScrollFadeIn from "../../hooks/useScrollFadeIn";

export default function Introgami() {
    const { elementRef, visible } = useScrollFadeIn(0.2);

    return (
        <section
            id="introgami"
            className="snap-section relative w-full h-[100dvh] overflow-hidden"
        >
            {/* Wallpaper */}
            <picture>
                <source
                    media="(max-width: 768px)"
                    srcSet="/introgamibg-mobile.png"
                />
                <img
                    src="/introgamibg.png"
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover object-center"
                />
            </picture>

            {/* Tarot Card Button */}
            <Link
                href="/"
                ref={elementRef}
                aria-label="Return to homepage"
                className={`${styles.logoButton} ${
                    visible ? styles.visible : ""
                }`}
            >
                <div className={`${styles.tarotCard} ${styles.pinkTheme}`}>
                    <div className={styles.cardInner}>

                        <span className={styles.cardNumber}>✧ III ✧</span>

                        <div className={styles.logoContainer}>
                            <img
                                src="/introgamiLogo.png"
                                alt="Introgami Logo"
                                className={styles.anyLogo}
                            />
                        </div>

                        <span className={styles.cardTitle}>
                            DIY Project Board
                        </span>

                        <span className={styles.cardSubtitle}>
                            CREATE • GUIDE • DESIGN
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