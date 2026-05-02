import { useState, useMemo } from "react";
import { useProducts } from "../contexts/ProductContext";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import SkeletonCard from "./admin/AdminProducts/SkeletonCard";
import ConfirmModal from "./admin/AdminProducts/ConfirmModal";
import EmptyState from "./admin/AdminProducts/EmptyState";

const AdminProducts = () => {
    const { products, setProducts, loading } = useProducts();
    const navigate = useNavigate();

    const [query, setQuery] = useState("");
    const [toDelete, setToDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");

    const formatPrice = (amount) => amount?.toLocaleString("es-MX", { style: "currency", currency: "MXN" }) ?? "$0.00";

    const CATEGORY_LABELS = {
        grano: "Grano",
        molido: "Molido",
        capsulas: "Cápsulas",
        accesorios: "Accesorios",
    };

    const inventoryPrice = products.reduce((total, product) => total + product.price * product.stock, 0);

    const filtered = useMemo(() => {
        if (!query.trim()) return products;
        const q = query.toLowerCase();
        return products.filter(
            (p) =>
                p.name?.toLowerCase().includes(q) ||
                p.category?.toLowerCase().includes(q)
        );
    }, [products, query]);

    const handleDelete = async () => {
        if (!toDelete) return;
        setDeleting(true);
        setErrorMsg("");
        try {
            const res = await fetch(`${API}/products/${toDelete._id}`, {
                method: "DELETE",
            });
            if (!res.ok) throw new Error("Error al eliminar el producto");
            setProducts((prev) => prev.filter((p) => p._id !== toDelete._id));
            setToDelete(null);
        } catch (err) {
            setErrorMsg(err.message);
            setToDelete(null);
        } finally {
            setDeleting(false);
        }
    };

    return (
        <>
            {/* Confirm modal */}
            {toDelete && (
                <ConfirmModal
                    product={toDelete}
                    onConfirm={handleDelete}
                    onCancel={() => setToDelete(null)}
                    deleting={deleting}
                />
            )}

            <div className="p-6 md:p-10 max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.35em] text-stone-400 mb-1">
                            Panel admin
                        </p>
                        <h1 className="text-2xl font-light text-stone-900 tracking-tight">
                            Productos
                            {!loading && (
                                <span className="ml-2 text-sm font-normal text-stone-400">
                                    ({products.length})
                                </span>
                            )}
                        </h1>
                        <div className="flex items-center gap-4 mt-3">
                            <div className="border border-stone-200 rounded-md px-3 py-2">
                                <p className="text-[10px] uppercase tracking-[0.25em] text-stone-400 mb-1">
                                    Valor de inventario
                                </p>
                                <p className="text-sm text-stone-800 font-medium tracking-wide">
                                    {formatPrice(inventoryPrice)}
                                </p>
                            </div>
                        </div>
                    </div>

                    <Link
                        to="/admin/createProducts"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl
                            bg-stone-900 text-white text-sm tracking-wide
                            hover:bg-stone-700 active:scale-[0.97] transition-all duration-200"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                        </svg>
                        Nuevo producto
                    </Link>
                </div>

                {/* Search */}
                <div className="relative mb-6 max-w-sm">
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none"
                        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                    </svg>
                    <input
                        type="search"
                        placeholder="Buscar por nombre o categoría..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2.5 border border-stone-200 rounded-xl text-sm
                            bg-white outline-none focus:border-stone-900 focus:ring-2 focus:ring-stone-100
                            placeholder:text-stone-300 transition-all duration-200"
                    />
                </div>

                {/* Error banner */}
                {errorMsg && (
                    <div className="mb-6 flex items-center gap-2.5 bg-red-50 border border-red-200
                        text-red-600 text-sm rounded-xl px-4 py-3">
                        <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01" />
                        </svg>
                        {errorMsg}
                        <button
                            onClick={() => setErrorMsg("")}
                            className="ml-auto opacity-50 hover:opacity-100 transition"
                        >
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                )}

                {/* Grid */}
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {loading ? (
                        [...Array(6)].map((_, i) => <SkeletonCard key={i} />)
                    ) : filtered.length > 0 ? (
                        filtered.map((product) => (
                            <div
                                key={product._id}
                                className="group bg-white rounded-2xl border border-stone-100
                                    overflow-hidden hover:shadow-lg hover:shadow-stone-100
                                    transition-all duration-300 flex flex-col"
                            >
                                {/* Image */}
                                <div className="w-full h-44 bg-stone-50 overflow-hidden flex items-center justify-center">
                                    <img
                                        src={product.images?.[0]?.url || "/placeholder.png"}
                                        alt={product.name}
                                        loading="lazy"
                                        className="h-full w-full object-contain p-4
                                            group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>

                                <div className="p-5 flex flex-col gap-2 flex-1">
                                    {/* Category */}
                                    <span className="text-[10px] uppercase tracking-widest text-stone-400">
                                        {CATEGORY_LABELS[product.category] ?? product.category}
                                    </span>

                                    {/* Name */}
                                    <h2 className="text-sm font-medium text-stone-900 line-clamp-1">
                                        {product.name}
                                    </h2>

                                    {/* Description */}
                                    <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed">
                                        {product.description}
                                    </p>

                                    {/* Price + stock */}
                                    <div className="flex items-center justify-between mt-auto pt-3 border-t border-stone-50">
                                        <span className="text-xs text-stone-400">
                                            Stock: <span className={`font-medium ${product.stock <= 5 ? "text-amber-500" : "text-stone-600"}`}>
                                                {product.stock}
                                            </span>
                                        </span>
                                        <span className="text-sm font-semibold text-stone-900">
                                            {formatPrice(product.price)}
                                        </span>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex gap-2 mt-3">
                                        <button
                                            onClick={() => navigate(`/admin/products/edit/${product._id}`)}
                                            className="flex-1 py-2 rounded-xl text-xs tracking-wide border
                                                border-stone-200 text-stone-700 hover:border-stone-900 hover:text-stone-900
                                                transition-all duration-200"
                                        >
                                            Editar
                                        </button>

                                        <button
                                            onClick={() => setToDelete(product)}
                                            className="flex-1 py-2 rounded-xl text-xs tracking-wide border
                                                border-red-100 text-red-400 hover:bg-red-50 hover:border-red-300
                                                transition-all duration-200"
                                        >
                                            Eliminar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <EmptyState query={query} />
                    )}
                </div>
            </div>
        </>
    );
};

export default AdminProducts;