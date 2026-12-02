"use client"; // react hooks and APIs being used
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import styles from "../../../app/styles/logobtn.module.css";
import useScrollFadeIn from "../../hooks/useScrollFadeIn";

export default function Introgami() {

    const { elementRef, visible } = useScrollFadeIn(0.2);


    return (
        <div id="introgami" className="relative w-full">
            <Image
                src="/introgamibg.png"
                alt=""
                width={1600}
                height={900}
                sizes="100vw"
                className="block w-full h-auto"
                
            />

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
                    width={800}
                    height={800}
                    className={styles.logoImage}
                />
            </Link>



        </div>
    );
}