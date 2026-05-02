import { Link } from "react-router-dom";
import { useProducts } from "../contexts/ProductContext";
import { useCart } from "../contexts/CartContext";
import { useState, useMemo, useCallback } from "react";

const formatPrice = (amount) =>
    amount?.toLocaleString("es-MX", { style: "currency", currency: "MXN" }) ?? "$0.00";

const CATEGORY_LABELS = {
    all: "Todos",
    grano: "Grano",
    molido: "Molido",
    capsulas: "Cápsulas",
    accesorios: "Accesorios",
};

const SkeletonCard = () => (
    <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden animate-pulse">
        <div className="w-full h-52 bg-stone-100" />
        <div className="p-5 space-y-3">
            <div className="h-3 bg-stone-100 rounded-full w-3/4" />
            <div className="h-3 bg-stone-100 rounded-full w-1/3" />
            <div className="h-4 bg-stone-100 rounded-full w-1/2 mt-1" />
            <div className="h-9 bg-stone-100 rounded-full mt-2" />
        </div>
    </div>
);

const ProductCard = ({ product, onAddToCart, adding }) => {
    return (
        <div className="group relative bg-white rounded-2xl border border-stone-100 overflow-hidden
            hover:shadow-2xl hover:shadow-stone-200/60 hover:-translate-y-1
            transition-all duration-300 ease-out flex flex-col">

            <Link to={`/products/${product._id}`} className="block w-full h-52 overflow-hidden bg-stone-50 shrink-0">
                <img
                    src={product.images?.[0]?.url || "/placeholder.png"}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 ease-out p-2"
                />
            </Link>

            {product.category && (
                <span className="absolute top-3 left-3 text-[10px] uppercase tracking-widest
                    bg-white/80 backdrop-blur-sm text-stone-500 border border-stone-200
                    px-2.5 py-1 rounded-full">
                    {CATEGORY_LABELS[product.category] ?? product.category}
                </span>
            )}

            <div className="p-5 flex flex-col gap-2 flex-1">
                <Link to={`/products/${product._id}`}>
                    <h2 className="text-sm font-medium text-stone-800 line-clamp-2 leading-snug
                        hover:text-stone-600 transition-colors">
                        {product.name}
                    </h2>
                </Link>

                <span className="text-base font-semibold text-stone-900 mt-auto pt-2">
                    {formatPrice(product.price)}
                </span>

                <button
                    onClick={() => onAddToCart(product)}
                    disabled={adding === product._id}
                    aria-label={`Añadir ${product.name} al carrito`}
                    className={`mt-1 py-2.5 rounded-xl text-sm tracking-wide transition-all duration-200
                        active:scale-[0.97]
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
};

const EmptyState = ({ filter }) => (
    <div className="col-span-full flex flex-col items-center justify-center py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center mb-4">
            <svg className="w-7 h-7 text-stone-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round"
                    d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
            </svg>
        </div>
        <p className="text-sm font-medium text-stone-600">Sin productos</p>
        <p className="text-xs text-stone-400 mt-1">
            No hay productos en la categoría{" "}
            <span className="font-medium text-stone-500">
                {CATEGORY_LABELS[filter] ?? filter}
            </span>
        </p>
    </div>
);

const Products = () => {
    const { products, loading } = useProducts();
    const { addToCart } = useCart();

    const [filter, setFilter] = useState("all");
    const [adding, setAdding] = useState(null);

    const categories = useMemo(() => {
        const cats = [...new Set(products.map((p) => p.category).filter(Boolean))];
        return ["all", ...cats];
    }, [products]);

    const filteredProducts = useMemo(
        () =>
            filter === "all"
                ? products
                : products.filter((p) => p.category === filter),
        [products, filter]
    );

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
        <div className="min-h-screen bg-stone-50 px-6 pt-16 pb-16">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="mb-10">
                    <p className="text-xs uppercase tracking-[0.3em] text-stone-400 mb-2">
                        Catálogo
                    </p>
                    <h1 className="text-4xl font-light text-stone-800 tracking-tight">
                        Todo el café
                    </h1>

                    {/* Count */}
                    {!loading && (
                        <p className="text-sm text-stone-400 mt-2">
                            {filteredProducts.length}{" "}
                            {filteredProducts.length === 1 ? "producto" : "productos"}
                        </p>
                    )}
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-2 mb-10 pb-8 border-b border-stone-200">
                    {(loading
                        ? ["all", "grano", "molido", "capsulas", "accesorios"]
                        : categories
                    ).map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-4 py-2 rounded-full text-xs tracking-wide uppercase transition-all duration-200
                                ${filter === cat
                                    ? "bg-stone-800 text-white shadow-sm"
                                    : "bg-white border border-stone-200 text-stone-600 hover:border-stone-400 hover:text-stone-800"
                                }`}
                        >
                            {CATEGORY_LABELS[cat] ?? cat}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {loading
                        ? [...Array(8)].map((_, i) => <SkeletonCard key={i} />)
                        : filteredProducts.length > 0
                            ? filteredProducts.map((product) => (
                                <ProductCard
                                    key={product._id}
                                    product={product}
                                    onAddToCart={handleAddToCart}
                                    adding={adding}
                                />
                            ))
                            : <EmptyState filter={filter} />
                    }
                </div>
            </div>
        </div>
    );
};

export default Products;