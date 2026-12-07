"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "../../../app/styles/logobtn.module.css";
import useScrollFadeIn from "../../hooks/useScrollFadeIn";

export default function Tmania() {
    const { elementRef, visible } = useScrollFadeIn(0.2);

    return (
        <div
            id="tmania"
            className="snap-section relative w-full h-[100dvh] overflow-hidden"
        >
            {/* Wallpaper */}
            <picture>
                <source
                    media="(max-width: 768px)"
                    srcSet="/tmaniabg-mobile.png"
                />

                <img
                    src="/tmaniabg.png"
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover object-center"
                />
            </picture>

            {/* Tarot Logo Button */}
            <Link
                href="/"
                ref={elementRef}
                aria-label="Go to Trinket Mania home"
                className={`${styles.logoButton} ${
                    visible ? styles.visible : ""
                }`}
            >
                <div className={`${styles.tarotCard} ${styles.blueTheme}`}>
                    <div className={styles.cardInner}>

                        <span className={styles.cardNumber}>
                            ✧ I ✧
                        </span>

                        <div className={styles.logoContainer}>
                            <Image
                                src="/tmaniaLogoIconBtn.png"
                                alt="Trinket Mania"
                                width={500}
                                height={500}
                                className={styles.tmaniaLogo}
                            />
                        </div>

                        <div className={styles.cardTitle}>
                            Trinket Collective
                        </div>

                        <div className={styles.cardSubtitle}>
                            CHARMS • TRINKETS • CURIOSITIES
                        </div>

                        <span className={styles.cardBottom}>✧</span>

                    </div>
                </div>
            </Link>
        </div>
    );
}