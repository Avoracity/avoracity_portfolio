"use client";

import Link from "next/link";
import { Chewy } from "next/font/google";
import styles from "../../../app/styles/logobtn.module.css";
import useScrollFadeIn from "../../hooks/useScrollFadeIn";

const chewy = Chewy({
    weight: "400",
    subsets: ["latin"],
});

export default function Artstudio() {
    const { elementRef, visible } = useScrollFadeIn(0.2);

    return (
        <section
            id="studio"
            className="snap-section relative w-full h-[100dvh] overflow-hidden"
        >
            {/* Wallpaper */}
            <picture>
                <source
                    media="(max-width: 768px)"
                    srcSet="/artportbg-mobile.png"
                />

                <img
                    src="/artportbg.png"
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover object-center"
                />
            </picture>

            {/* Purple Tarot Card */}
            <Link
                href="/studio/commissions"
                ref={elementRef}
                aria-label="Visit Artstudio commissions"
                className={`${styles.logoButton} ${
                    visible ? styles.visible : ""
                }`}
            >
                <div className={`${styles.tarotCard} ${styles.purpleTheme}`}>
                    <div className={styles.cardInner}>

                        <span className={styles.cardNumber}>
                            ✧ I ✧
                        </span>

                        <div className={styles.cardSymbol}>
                            ✎
                        </div>

                        <span className={`${styles.cardTitle} ${chewy.className}`}>
                            Avoracity Shop
                        </span>

                        <span className={styles.cardSubtitle}>
                            CREATE • GAZE • DREAM
                        </span>

                        <span className={styles.cardBottom}>
                            ✧
                        </span>

                    </div>
                </div>
            </Link>

            {/* Commissions Button */}
            <Link
                href="/studio/commissions"
                className={`${styles.commissionsBtn} ${chewy.className} absolute bottom-20 left-1/2 -translate-x-1/2`}
            >
                <span>View Commissions</span>
                <span className={styles.btnArrow}>➜</span>
            </Link>

        </section>
    );
}