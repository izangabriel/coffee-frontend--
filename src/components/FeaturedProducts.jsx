import { useEffect, useRef, useMemo, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../contexts/ProductContext";
import { useCart } from "../contexts/CartContext";
import Reveal from "./Reveal";
import SkeletonCard from "./SkeletonCard";
import ProductCard from "./ProductCard";

const FeaturedProducts = () => {
    const { products, loading } = useProducts();
    const { addToCart } = useCart();
    const [adding, setAdding] = useState(null);

    const featured = useMemo(() => products?.slice(0, 8) ?? [], [products]);

    const handleAddToCart = useCallback(async (product) => {
        if (adding) return;
        setAdding(product._id);
        try {
            await addToCart(product._id);
        } catch (err) {
            console.error("Error al agregar al carrito:", err);
        } finally {
            setTimeout(() => setAdding(null), 400);
        }
    }, [adding, addToCart]);

    return (
        <>
            <section className="w-full px-6 md:px-20 py-24 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto">

                    <div className="flex items-end justify-between mb-12 gap-6">
                        <div className="flex flex-col gap-3">
                            <Reveal>
                                <span className="text-[11px] uppercase tracking-[0.4em] text-stone-400">
                                    Destacados
                                </span>
                            </Reveal>
                            <Reveal delay={80}>
                                <h2 className="text-3xl md:text-4xl font-light text-stone-900 tracking-tight">
                                    Productos destacados
                                </h2>
                            </Reveal>
                            <Reveal delay={140}>
                                <p className="text-stone-400 text-sm">
                                    Descubre nuestros cafés más populares
                                </p>
                            </Reveal>
                        </div>

                        <Reveal delay={100}>
                            <Link
                                to="/products"
                                className="hidden md:inline-flex items-center gap-2 shrink-0
                                    text-sm text-stone-500 hover:text-stone-900
                                    border border-stone-200 hover:border-stone-900
                                    px-5 py-2.5 rounded-full transition-all duration-200"
                            >
                                Ver todos
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                </svg>
                            </Link>
                        </Reveal>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                        {loading
                            ? [...Array(4)].map((_, i) => (
                                <Reveal key={i} delay={i * 80}>
                                    <SkeletonCard />
                                </Reveal>
                            ))
                            : featured.map((product, i) => (
                                <Reveal key={product._id} delay={i * 80}>
                                    <ProductCard
                                        product={product}
                                        onAddToCart={handleAddToCart}
                                        adding={adding}
                                    />
                                </Reveal>
                            ))
                        }
                    </div>

                    {!loading && (
                        <Reveal delay={100}>
                            <div className="mt-10 flex justify-center md:hidden">
                                <Link
                                    to="/products"
                                    className="inline-flex items-center gap-2 text-sm text-stone-600
                                        border border-stone-300 px-6 py-3 rounded-full
                                        hover:border-stone-900 hover:text-stone-900 transition-all duration-200"
                                >
                                    Ver todos los productos
                                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                    </svg>
                                </Link>
                            </div>
                        </Reveal>
                    )}

                </div>
            </section>
        </>
    );
};

export default FeaturedProducts;