import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../contexts/ProductContext";
import imgHero from "../assets/images/hero.png";
import useMountReveal from "../hooks/useMountReveal"

const Hero = () => {
    const { products } = useProducts();
    const ref = useMountReveal();

    const featured = products?.find((p) => p.category === "grano") ?? products?.[0];

    return (
        <>
            <section className="relative w-full min-h-[680px] md:h-[760px] overflow-hidden">
                <img
                    src={imgHero}
                    alt="Café altura de Chiapas — Café Imperium"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                    loading="eager"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/30 to-transparent" />

                <div
                    ref={ref}
                    className="hero-content relative w-full h-full min-h-[680px] md:h-[760px]
                        flex flex-col justify-center px-6 md:px-20 gap-6 text-white"
                >

                    <span className="delay-1 text-[11px] uppercase tracking-[0.4em] text-amber-300/80 font-medium">
                        Perfil brillante · Cítrico · Dulce · Nuez
                    </span>

                    <h1 className="delay-2 text-4xl md:text-6xl lg:text-7xl font-light leading-tight tracking-tight max-w-2xl">
                        Café altura
                        <br />
                        <em className="not-italic text-amber-100">de Chiapas</em>
                        <br />
                        ha llegado
                    </h1>

                    <p className="delay-3 text-base md:text-lg text-white/70 max-w-sm leading-relaxed">
                        Notas dulces, cítricas y frutos secos con un balance
                        perfecto en cada taza.
                    </p>

                    <div className="delay-4 flex items-center gap-4 mt-2">
                        {featured ? (
                            <Link
                                to={`/products/${featured._id}`}
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full
                                    bg-white text-stone-900 text-sm font-medium tracking-wide
                                    hover:bg-amber-50 active:scale-[0.97]
                                    transition-all duration-200 shadow-lg shadow-black/20"
                            >
                                Comprar ahora
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                </svg>
                            </Link>
                        ) : null}

                        <Link
                            to="/products"
                            className="text-sm text-white/60 hover:text-white transition-colors underline underline-offset-4"
                        >
                            Ver catálogo
                        </Link>
                    </div>
                </div>

                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
                    <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
                    <div className="animate-bounce-slow">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>

            </section>
        </>
    );
};

export default Hero;