import useScrollReveal from "../hooks/Usescrollreveal";

const Reveal = ({ children, delay = 0, className = "" }) => {
    const ref = useScrollReveal();

    return (
        <div
            ref={ref}
            className={`reveal-el ${className}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
};

export default Reveal;