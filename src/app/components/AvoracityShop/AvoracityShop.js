
import Link from "next/link";
import Image from "next/image";
import { Chewy } from "next/font/google";
import styles from "../../../app/styles/Artstudio.module.css";
import useScrollFadeIn from "../../hooks/useScrollFadeIn";

const chewy = Chewy({
  weight: "400",
  subsets: ["latin"],
});

export default function Artstudio() {

  const { elementRef, visible } = useScrollFadeIn(0.2);
  
  return (
    <div id="studio" className="snap-section relative w-full h-[100dvh] overflow-hidden">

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
            
      {/* Commissions Button */}
      <Link
        href="/studio/commissions"
        className={`${styles.commissionsBtn} ${chewy.className} absolute bottom-20 left-1/2 -translate-x-1/2`}
      >
        <span>View Commissions</span>
        <span className={styles.btnArrow}>➜</span>
      </Link>

    </div>
  );
}
