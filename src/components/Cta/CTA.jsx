import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import SkeletonCard from "./SkeletonCard";
import useShuffledProducts from "../../hooks/useShuffledProducts";
import Reveal from "../Reveal";

const CTA = () => {
    const { displayed, loading, sectionRef } = useShuffledProducts(4);

    return (
        <>
            <section
                ref={sectionRef}
                className="w-full bg-stone-900 py-28 px-6 md:px-20 text-white overflow-hidden"
            >
                <div className="max-w-6xl mx-auto flex flex-col gap-16">

                    <div className="text-center flex flex-col gap-5">
                        <Reveal>
                            <span className="text-[11px] uppercase tracking-[0.4em] text-stone-500">
                                Explora más
                            </span>
                        </Reveal>

                        <Reveal delay={80}>
                            <h2 className="text-3xl md:text-5xl font-light leading-tight tracking-tight">
                                Encuentra el café
                                <br />
                                <em className="not-italic text-stone-400">ideal para ti</em>
                            </h2>
                        </Reveal>

                        <Reveal delay={140}>
                            <p className="text-stone-400 leading-relaxed text-base md:text-lg max-w-xl mx-auto">
                                Descubre toda nuestra selección y elige el café que mejor
                                se adapte a tu estilo y preferencias.
                            </p>
                        </Reveal>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                        {loading
                            ? [...Array(4)].map((_, i) => (
                                <Reveal key={i} delay={i * 80}>
                                    <SkeletonCard />
                                </Reveal>
                            ))
                            : displayed.map((product, i) => (
                                <Reveal key={product._id} delay={i * 80}>
                                    <ProductCard product={product} />
                                </Reveal>
                            ))
                        }
                    </div>

                    <div className="w-full h-px bg-white/10" />

                    <Reveal>
                        <div className="text-center flex flex-col items-center gap-4">
                            <p className="text-stone-500 text-sm">
                                ¿No encontraste lo que buscas?
                            </p>
                            <Link
                                to="/products"
                                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full
                                    border border-white/30 text-white text-sm tracking-wide
                                    hover:bg-white hover:text-stone-900 hover:border-white
                                    active:scale-[0.97] transition-all duration-300"
                            >
                                Ver todos los productos
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                </svg>
                            </Link>
                        </div>
                    </Reveal>
                </div>
            </section>
        </>
    );
};

export default CTA;