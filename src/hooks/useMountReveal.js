import { useEffect, useRef } from "react";

const useMountReveal = () => {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const timer = setTimeout(() => el.classList.add("is-visible"), 80);
        return () => clearTimeout(timer);
    }, []);

    return ref;
};

export default useMountReveal