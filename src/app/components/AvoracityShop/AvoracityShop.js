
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
    <div id="studio" className="relative w-full">

      {/* Wallpaper */}
      <Image
        src="/artportbg.png"
        alt=""
        width={1600}
        height={900}
        sizes="100vw"
        className="block w-full h-auto"
      />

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
