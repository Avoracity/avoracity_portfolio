"use client"; // react hooks and APIs being used
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import styles from "../../../app/styles/logobtn.module.css";
import useScrollFadeIn from "../../hooks/useScrollFadeIn";


export default function Tmania() {

    const { elementRef, visible } = useScrollFadeIn(0.2);
  

    return (
        <div id="tmania" className="snap-section relative w-full h-[100dvh] overflow-hidden">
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

           {/* Clickable Logo */}
            <Link
                href="/"
                ref={elementRef}
                aria-label="go to trinketmania.com"
                className={`${styles.logoButton} ${
                    visible ? styles.visible : ""
                }`}
            >
                <Image
                    src="/tmaniaLogoIconBtn.png"
                    alt="Home"
                    width={800}
                    height={800}
                    className={styles.logoImage}
                />
            </Link>



        </div>
    );
}