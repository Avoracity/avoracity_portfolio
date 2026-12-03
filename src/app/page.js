"use client";
import Navbar from "@/app/components/Navbar/Navbar";
import Hero from "@/app/components/Hero/Hero";
import Studio from "@/app/components/AvoracityShop/AvoracityShop";
import Introgami from "@/app/components/Introgami/Introgami";
import Lividi from "@/app/components/Lividi/Lividi";
import Tmania from "@/app/components/Tmania/Tmania";
import Cssplayground from "@/app/components/Playground/Cssplayground";
import Footer from "@/app/components/Footer/Footer";
import { useEffect } from "react";
import  useFullPageScroll  from "@/app/hooks/useFullPageScroll";

export default function Home() {
 useFullPageScroll();
  // Scroll to top on page reload
 useEffect(() => {
  if (window.location.hash) {
    history.replaceState(null, "", window.location.pathname);
  }
  window.scrollTo(0, 0);
}, []);

  return (
    <div className="">
      <main className="">
        <Navbar />
        <Hero />
        <Tmania />
        <Studio />
        <Introgami />
        <Lividi />
        <Cssplayground />
        <Footer />
      </main>
    </div>
  );
}
