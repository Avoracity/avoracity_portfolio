"use client";

import Link from "next/link";
import { Chewy } from "next/font/google";
import styles from "../../app/styles/CommissionsMenu.module.css";

const chewy = Chewy({
    weight: "400",
    subsets: ["latin"],
});

const COMMISSIONS = [
    { slug: "chibi-full-body", label: "Chibi", sub: "Full Body", tag: "CHBI·FB", color: "purple" },
    { slug: "chibi-half-body", label: "Chibi", sub: "Half Body", tag: "CHBI·HB", color: "pink" },
    { slug: "chibi-dynamic", label: "Chibi", sub: "Dynamic", tag: "CHBI·DY", color: "blue" },
    { slug: "classic-full-body", label: "Classic", sub: "Full Body", tag: "CLSC·FB", color: "pink" },
    { slug: "classic-half-body", label: "Classic", sub: "Half Body", tag: "CLSC·HB", color: "purple" },
    { slug: "classic-dynamic", label: "Classic", sub: "Dynamic", tag: "CLSC·DY", color: "green" },
    { slug: "glasses-jewelry", label: "Add-ons", sub: "Glasses & Jewelry", tag: "ADD·ON", color: "blue" },
];

export default function CommissionsMenu() {
    return (
        <main className={styles.commissionsMenu}>

            {/* Decorative background elements */}
            <div className={styles.decorationOne}>✦</div>
            <div className={styles.decorationTwo}>✧</div>
            <div className={styles.decorationThree}>♡</div>
            <div className={styles.decorationFour}>✦</div>

            {/* Header */}
            <header className={styles.menuHeader}>
                <p className={styles.menuEyebrow}>
                    ✿ Avoracity Studio · Commission Types ✿
                </p>

                <h1 className={`${styles.menuTitle} ${chewy.className}`}>
                    Select your
                    <br />
                    <span>commission!</span>
                </h1>

                <p className={styles.menuDescription}>
                    Choose your favorite style and let&apos;s create something cute.
                </p>
            </header>

            {/* Commission cards */}
            <ul className={styles.commissionList}>
                {COMMISSIONS.map((c) => (
                    <li key={c.slug}>
                        <Link
                            href={`/studio/commissions/${c.slug}`}
                            className={`${styles.commissionCard} ${styles[c.color]}`}
                        >
                            <div className={styles.cardLeft}>
                                <span className={styles.itemTag}>
                                    {c.tag}
                                </span>

                                <div className={styles.cardText}>
                                    <span className={`${styles.itemLabel} ${chewy.className}`}>
                                        {c.label}
                                    </span>

                                    <span className={styles.itemSub}>
                                        {c.sub}
                                    </span>
                                </div>
                            </div>

                            <span className={styles.itemArrow}>
                                →
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>

            {/* Footer */}
            <footer className={styles.menuFooter}>
                <span>☆ Many wishes and trinkets by Avoracity ☆</span>
            </footer>

        </main>
    );
}
