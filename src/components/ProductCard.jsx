import React from 'react'
import { Link } from 'react-router-dom';

const ProductCard = ({ product, onAddToCart, adding }) => {
    const formatPrice = (amount) =>
        amount?.toLocaleString("es-MX", { style: "currency", currency: "MXN" }) ?? "$0.00";

    const CATEGORY_LABELS = {
        grano: "Grano",
        molido: "Molido",
        capsulas: "Cápsulas",
        accesorios: "Accesorios",
    };

    const hasDiscount =
        product.originalPrice && product.originalPrice > product.price;

    return (
        <div className="group relative bg-white rounded-2xl border border-stone-100 overflow-hidden
            hover:shadow-2xl hover:shadow-stone-200/60 hover:-translate-y-1
            transition-all duration-300 ease-out flex flex-col">

            {/* Image */}
            <Link
                to={`/products/${product._id}`}
                className="block w-full h-52 overflow-hidden bg-stone-50 shrink-0"
            >
                <img
                    src={product.images?.[0]?.url || "/placeholder.png"}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-contain p-2
                        group-hover:scale-105 transition-transform duration-500 ease-out"
                />
            </Link>

            {/* Discount badge */}
            {hasDiscount && (
                <span className="absolute top-3 right-3 text-[10px] font-medium
                    bg-amber-400 text-white px-2.5 py-1 rounded-full tracking-wide">
                    Oferta
                </span>
            )}

            {/* Category badge */}
            {product.category && (
                <span className="absolute top-3 left-3 text-[10px] uppercase tracking-widest
                    bg-white/80 backdrop-blur-sm text-stone-500 border border-stone-200
                    px-2.5 py-1 rounded-full">
                    {CATEGORY_LABELS[product.category] ?? product.category}
                </span>
            )}

            {/* Info */}
            <div className="p-5 flex flex-col gap-2 flex-1">
                <Link to={`/products/${product._id}`}>
                    <h3 className="text-sm font-medium text-stone-900 line-clamp-2 leading-snug
                        hover:text-stone-600 transition-colors">
                        {product.name}
                    </h3>
                </Link>

                {/* Price */}
                <div className="flex items-baseline gap-2 mt-auto pt-2">
                    <span className="text-base font-semibold text-stone-900">
                        {formatPrice(product.price)}
                    </span>
                    {hasDiscount && (
                        <span className="text-xs text-stone-400 line-through">
                            {formatPrice(product.originalPrice)}
                        </span>
                    )}
                </div>

                {/* Add to cart */}
                <button
                    onClick={() => onAddToCart(product)}
                    disabled={adding === product._id}
                    aria-label={`Añadir ${product.name} al carrito`}
                    className={`mt-1 py-2.5 rounded-xl text-sm tracking-wide
                        transition-all duration-200 active:scale-[0.97]
                        ${adding === product._id
                            ? "bg-stone-800 text-white opacity-70 cursor-not-allowed"
                            : "border border-stone-800 text-stone-800 hover:bg-stone-800 hover:text-white"
                        }`}
                >
                    {adding === product._id ? (
                        <span className="flex items-center justify-center gap-2">
                            <svg className="w-3.5 h-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                            </svg>
                            Agregando...
                        </span>
                    ) : (
                        "Añadir al carrito"
                    )}
                </button>
            </div>
        </div>
    );
}

export default ProductCard