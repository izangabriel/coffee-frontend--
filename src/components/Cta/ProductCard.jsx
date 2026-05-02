import { Link } from "react-router-dom";

const formatPrice = (amount) =>
    amount?.toLocaleString("es-MX", { style: "currency", currency: "MXN" }) ?? "$0.00";

const CATEGORY_LABELS = {
    grano: "Grano",
    molido: "Molido",
    capsulas: "Cápsulas",
    accesorios: "Accesorios",
};

const ProductCard = ({ product }) => (
    <Link
        to={`/products/${product._id}`}
        className="group relative bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10
            overflow-hidden transition-all duration-300
            hover:bg-white/10 hover:-translate-y-1 hover:border-white/20
            hover:shadow-xl hover:shadow-black/30 flex flex-col"
    >
        {/* Image */}
        <div className="h-36 flex items-center justify-center p-4 overflow-hidden shrink-0">
            <img
                src={product.images?.[0]?.url || "/placeholder.png"}
                alt={product.name}
                loading="lazy"
                className="h-full object-contain transition-transform duration-500 group-hover:scale-105"
            />
        </div>

        {/* Info */}
        <div className="px-4 pb-5 flex flex-col gap-1 flex-1">
            <span className="text-[10px] uppercase text-white/40 tracking-widest">
                {CATEGORY_LABELS[product.category] ?? product.category}
            </span>
            <h3 className="text-xs text-white/80 line-clamp-2 leading-relaxed">
                {product.name}
            </h3>
            <span className="text-sm font-medium text-white mt-auto pt-2">
                {formatPrice(product.price)}
            </span>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500
            bg-gradient-to-t from-white/10 to-transparent pointer-events-none" />
    </Link>
);

export default ProductCard;