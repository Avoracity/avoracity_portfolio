"use client";

import Image from "next/image";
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
                            ✧ II ✧
                        </span>

                        <div className={styles.logoContainer}>
                            <Image
                                src="/Avoracitylogo.png"
                                alt="Avoracity"
                                width={500}
                                height={500}
                                className={styles.anyLogo}
                            />
                        </div>

                        <span className={`${styles.cardTitle} ${chewy.className}`}>
                            Commission Studio
                        </span>

                        <span className={styles.cardSubtitle}>
                            EXPLORE • GAZE • DREAM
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