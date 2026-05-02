import { useMemo, useState, useCallback } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useProducts } from "../contexts/ProductContext";
import { useCart } from "../contexts/CartContext";

const formatPrice = (amount) =>
    amount?.toLocaleString("es-MX", { style: "currency", currency: "MXN" }) ?? "$0.00";

const CATEGORY_LABELS = {
    grano: "Grano",
    molido: "Molido",
    capsulas: "Cápsulas",
    accesorios: "Accesorios",
};

const BackButton = () => {
    const navigate = useNavigate();
    return (
        <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-sm text-stone-500 hover:text-stone-800 transition-colors group"
        >
            <svg
                className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform"
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
            >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Volver
        </button>
    );
};

const StockBadge = ({ stock }) => {
    if (stock === undefined || stock === null) return null;

    const isLow = stock > 0 && stock <= 5;
    const isOut = stock === 0;

    return (
        <span className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium
            ${isOut
                ? "bg-red-50 text-red-500 border border-red-100"
                : isLow
                    ? "bg-amber-50 text-amber-600 border border-amber-100"
                    : "bg-green-50 text-green-600 border border-green-100"
            }`}
        >
            <span className={`w-1.5 h-1.5 rounded-full ${isOut ? "bg-red-400" : isLow ? "bg-amber-400" : "bg-green-400"}`} />
            {isOut ? "Sin stock" : isLow ? `Últimas ${stock} unidades` : `${stock} disponibles`}
        </span>
    );
};

const ImageGallery = ({ images, name }) => {
    const [selected, setSelected] = useState(0);
    const validImages = images?.filter((img) => img?.url) ?? [];
    const src = validImages[selected]?.url || "/placeholder.png";

    return (
        <div className="flex flex-col gap-4">
            {/* Main image */}
            <div className="bg-stone-50 rounded-3xl overflow-hidden flex items-center justify-center aspect-square border border-stone-100">
                <img
                    key={src}
                    src={src}
                    alt={name}
                    className="w-full h-full object-contain p-8 transition-opacity duration-300"
                />
            </div>

            {/* Thumbnails */}
            {validImages.length > 1 && (
                <div className="flex gap-3">
                    {validImages.map((img, i) => (
                        <button
                            key={i}
                            onClick={() => setSelected(i)}
                            aria-label={`Ver imagen ${i + 1}`}
                            className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all duration-200 bg-stone-50 shrink-0
                                ${selected === i
                                    ? "border-stone-800 opacity-100"
                                    : "border-transparent opacity-50 hover:opacity-80"
                                }`}
                        >
                            <img
                                src={img.url}
                                alt={`${name} ${i + 1}`}
                                loading="lazy"
                                className="w-full h-full object-contain p-1"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

const SkeletonDetail = () => (
    <div className="max-w-6xl mx-auto px-6 pt-28 pb-16 animate-pulse">
        <div className="h-4 w-16 bg-stone-100 rounded-full mb-10" />
        <div className="grid md:grid-cols-2 gap-12">
            <div className="aspect-square bg-stone-100 rounded-3xl" />
            <div className="flex flex-col gap-4 pt-2">
                <div className="h-3 w-20 bg-stone-100 rounded-full" />
                <div className="h-7 w-3/4 bg-stone-100 rounded-full" />
                <div className="space-y-2 mt-2">
                    <div className="h-3 bg-stone-100 rounded-full w-full" />
                    <div className="h-3 bg-stone-100 rounded-full w-5/6" />
                    <div className="h-3 bg-stone-100 rounded-full w-4/6" />
                </div>
                <div className="h-8 w-32 bg-stone-100 rounded-full mt-2" />
                <div className="h-12 bg-stone-100 rounded-xl mt-4" />
            </div>
        </div>
    </div>
);

const NotFound = () => (
    <div className="min-h-screen bg-stone-50 flex flex-col items-center justify-center text-center px-6">
        <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center mb-4">
            <svg className="w-7 h-7 text-stone-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        </div>
        <p className="text-sm font-medium text-stone-700">Producto no encontrado</p>
        <p className="text-xs text-stone-400 mt-1 mb-6">El producto que buscas no existe o fue eliminado</p>
        <Link
            to="/products"
            className="text-sm border border-stone-800 text-stone-800 px-5 py-2 rounded-full hover:bg-stone-800 hover:text-white transition-all duration-200"
        >
            Ver todos los productos
        </Link>
    </div>
);

// ─── Main Component ──────────────────────────────────────────────────────────

const ProductDetail = () => {
    const { productId } = useParams();
    const { products, loading } = useProducts();
    const { addToCart } = useCart();

    const [adding, setAdding] = useState(false);
    const [added, setAdded] = useState(false);

    const product = useMemo(
        () => products.find((p) => p._id === productId),
        [products, productId]
    );

    const handleAddToCart = useCallback(async () => {
        if (adding || !product || product.stock === 0) return;
        setAdding(true);
        try {
            await addToCart(product._id);
            setAdded(true);
            setTimeout(() => setAdded(false), 2000);
        } catch (err) {
            console.error("Error al agregar al carrito:", err);
        } finally {
            setAdding(false);
        }
    }, [adding, product, addToCart]);

    if (loading) return <SkeletonDetail />;
    if (!product) return <NotFound />;

    const outOfStock = product.stock === 0;

    return (
        <div className="min-h-screen bg-stone-50">
            <div className="max-w-6xl mx-auto px-6 pt-16 pb-16">

                {/* Breadcrumb */}
                <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-stone-400 mb-10">
                    <BackButton />
                    <span>/</span>
                    <Link to="/products" className="hover:text-stone-600 transition-colors">
                        Productos
                    </Link>
                    <span>/</span>
                    <span className="text-stone-600 truncate max-w-[160px]">{product.name}</span>
                </nav>

                <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">

                    {/* Gallery */}
                    <ImageGallery images={product.images} name={product.name} />

                    {/* Info */}
                    <div className="flex flex-col gap-5 md:pt-2">

                        {/* Category */}
                        <span className="text-xs uppercase tracking-[0.3em] text-stone-400">
                            {CATEGORY_LABELS[product.category] ?? product.category}
                        </span>

                        {/* Name */}
                        <h1 className="text-3xl font-light text-stone-900 leading-snug tracking-tight">
                            {product.name}
                        </h1>

                        {/* Stock badge */}
                        <StockBadge stock={product.stock} />

                        {/* Divider */}
                        <div className="border-t border-stone-100" />

                        {/* Description */}
                        <p className="text-sm text-stone-600 leading-relaxed">
                            {product.description || "Sin descripción disponible."}
                        </p>

                        {/* Price */}
                        <div className="flex items-baseline gap-2 mt-1">
                            <span className="text-3xl font-semibold text-stone-900">
                                {formatPrice(product.price)}
                            </span>
                            <span className="text-xs text-stone-400">MXN</span>
                        </div>

                        {/* Add to cart */}
                        <button
                            onClick={handleAddToCart}
                            disabled={adding || outOfStock}
                            aria-label={outOfStock ? "Sin stock" : `Añadir ${product.name} al carrito`}
                            className={`mt-2 py-3.5 rounded-xl text-sm font-medium tracking-wide
                                transition-all duration-200 active:scale-[0.98]
                                ${outOfStock
                                    ? "bg-stone-100 text-stone-400 cursor-not-allowed"
                                    : added
                                        ? "bg-green-600 text-white"
                                        : adding
                                            ? "bg-stone-800 text-white opacity-70 cursor-not-allowed"
                                            : "bg-stone-900 text-white hover:bg-stone-700"
                                }`}
                        >
                            {outOfStock ? (
                                "Sin stock"
                            ) : adding ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                                    </svg>
                                    Agregando...
                                </span>
                            ) : added ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                    </svg>
                                    ¡Agregado!
                                </span>
                            ) : (
                                "Añadir al carrito"
                            )}
                        </button>

                        {/* Extra info */}
                        <div className="mt-4 border border-stone-100 rounded-2xl divide-y divide-stone-100 text-sm">
                            <div className="flex items-center gap-3 px-4 py-3 text-stone-500">
                                <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                                </svg>
                                Envío gratis en pedidos mayores a $500
                            </div>
                            <div className="flex items-center gap-3 px-4 py-3 text-stone-500">
                                <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                                </svg>
                                Pago 100% seguro
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;