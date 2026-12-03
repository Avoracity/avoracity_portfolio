"use client";

import Link from "next/link";
import styles from "../../../app/styles/logobtn.module.css";
import useScrollFadeIn from "../../hooks/useScrollFadeIn";
import Image from "next/image";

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

            {/* Clickable Logo */}
            <Link
                href="/"
                ref={elementRef}
                aria-label="Return to homepage"
                className={`${styles.logoButton} ${
                    visible ? styles.visible : ""
                }`}
            >
                <Image
                    src="/introgamiLogoIconBtn.png"
                    alt="Home"
                    className={styles.logoImage}
                    width={800}
                    height={800}
                />
            </Link>
        </section>
    );
}