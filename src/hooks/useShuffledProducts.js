import { useEffect, useRef, useMemo, useState } from "react";
import { useProducts } from "../contexts/ProductContext";

const shuffleArray = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
};

const useShuffledProducts = (count = 4) => {
    const { products, loading } = useProducts();
    const [seed, setSeed] = useState(0);
    const sectionRef = useRef(null);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setSeed((s) => s + 1);
            },
            { threshold: 0.3 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const displayed = useMemo(() => {
        if (!products?.length) return [];
        return shuffleArray(products).slice(0, count);
    }, [seed, products, count]);

    return { displayed, loading, sectionRef };
};

export default useShuffledProducts;