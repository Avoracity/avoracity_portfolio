"use client";

import { useEffect } from "react";

export default function useFullPageScroll() {
    useEffect(() => {
        let isScrolling = false;
        let lastScrollTime = 0;

        const sections = Array.from(
            document.querySelectorAll(".snap-section")
        );

        function handleWheel(e) {
            if (isScrolling) {
                e.preventDefault();
                return;
            }

            const now = Date.now();

            // Prevent accidental repeated scroll events
            if (now - lastScrollTime < 800) return;

            const direction = e.deltaY > 0 ? 1 : -1;

            const currentIndex = sections.findIndex((section) => {
                const rect = section.getBoundingClientRect();
                return rect.top >= -5 && rect.top <= 5;
            });

            if (currentIndex === -1) return;

            const nextIndex = Math.max(
                0,
                Math.min(sections.length - 1, currentIndex + direction)
            );

            if (nextIndex === currentIndex) return;

            e.preventDefault();

            isScrolling = true;
            lastScrollTime = now;

            const targetY =
                sections[nextIndex].getBoundingClientRect().top +
                window.scrollY;

            const startY = window.scrollY;
            const distance = targetY - startY;
            const startTime = performance.now();
            const duration = 800;

            function animate(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);

                const ease =
                    progress < 0.5
                        ? 2 * progress * progress
                        : 1 - Math.pow(-2 * progress + 2, 2) / 2;

                window.scrollTo(0, startY + distance * ease);

                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    isScrolling = false;
                }
            }

            requestAnimationFrame(animate);
        }

        window.addEventListener("wheel", handleWheel, {
            passive: false,
        });

        return () => {
            window.removeEventListener("wheel", handleWheel);
        };
    }, []);
}