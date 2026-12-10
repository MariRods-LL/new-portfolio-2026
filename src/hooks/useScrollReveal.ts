
import { useEffect, type RefObject } from "react";

export function useScrollReveal(
    containerRef: RefObject<HTMLElement | null>
) {

    useEffect(() => {

        const container = containerRef.current;

        if (!container) return;

        // Seleciona somente os elementos dentro do main
        const elements = container.querySelectorAll<HTMLElement>("section");

        const observer = new IntersectionObserver(
            (entries: IntersectionObserverEntry[]) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                    } else {
                        entry.target.classList.remove("visible");
                    }

                });

            },
            {
                threshold: 0,
                rootMargin: "0px 0px -20% 0px"
            }
        );

        elements.forEach((element: HTMLElement) => {
            observer.observe(element);
        });

        return () => {
            observer.disconnect();
        };

    }, [containerRef]);
}
