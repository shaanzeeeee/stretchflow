"use client";

import { useEffect, useRef } from "react";

/**
 * Intersection Observer hook that adds the `visible` class to elements
 * with scroll-animation CSS classes (fade-up, fade-in, slide-in-left, etc.)
 */
export function useScrollReveal() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const targets = container.querySelectorAll(
            ".fade-up, .fade-in, .slide-in-left, .slide-in-right, .stagger-children"
        );

        if (targets.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
        );

        targets.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return containerRef;
}
