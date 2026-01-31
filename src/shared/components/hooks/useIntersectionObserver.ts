import { useEffect } from "react";

export function useIntersectionObserver(
    el: React.RefObject<Element>,
    onIntersect: () => void,
    enabled: boolean
) {
    useEffect(() => {
        if (!enabled) return;
        const node = el.current;
        if (!node) return;

        const io = new IntersectionObserver((entries) => {
            if (entries[0]?.isIntersecting) onIntersect();
        });

        io.observe(node);
        return () => io.disconnect();
    }, [el, onIntersect, enabled]);
}
