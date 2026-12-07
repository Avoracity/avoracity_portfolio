"use client";

import { forwardRef } from "react";
import styles from "../../styles/csplygrnd.module.css";

const Modal = forwardRef(function Modal(props, ref) {
return (
<div          ref={ref}          className={styles.modalWrapper}      >
{/* OUTER TAROT CARD */}
<div className={styles.tarotCard}>


            {/* INNER CARD */}
            <div className={styles.cardInner}>

                {/* MOVING BLACK BACKGROUND */}
                <div className={styles.animatedBackground}>

                    <div className={styles.blackBackground} />

                    <div className={styles.movingStars} />

                    <div className={styles.backgroundGradient} />

                </div>

                {/* CARD CONTENT */}
                <div className={styles.cardContent}>

                    <span className={styles.cardNumber}>
                        ✧ V ✧
                    </span>

                    <div className={styles.cardSymbol}>
                        {"</>"}
                    </div>

                    <span className={styles.cardTitle}>
                        CSS Playground
                    </span>

                    <span className={styles.cardSubtitle}>
                        EXPLORE • CREATE • PLAY
                    </span>

                    <span className={styles.cardBottom}>
                        ✧
                    </span>

                </div>
            </div>
        </div>
    </div>
);


});

Modal.displayName = "Modal";

export default Modal;
