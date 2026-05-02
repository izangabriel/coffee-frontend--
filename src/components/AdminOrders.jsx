import { useState, useMemo, useEffect, useCallback } from "react";
import API from "../services/api";
import ConfirmModal from "./admin/AdminOrders/ConfirmModal";
import OrderCard from "./admin/AdminOrders/OrderCard";
import EmptyState from "./admin/AdminOrders/EmptyState";
import StatusBadge from "./admin/AdminOrders/StatusBadge";
import SkeletonRow from "./admin/AdminOrders/SkeletonRow";

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [query, setQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [toDelete, setToDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [updatingId, setUpdatingId] = useState(null);
    const [errorMsg, setErrorMsg] = useState("");

    const formatPrice = (amount) =>
        amount?.toLocaleString("es-MX", { style: "currency", currency: "MXN" }) ?? "$0.00";

    const formatDate = (dateStr) =>
        new Date(dateStr).toLocaleDateString("es-MX", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });

    const STATUS_CONFIG = {
        pending: { label: "Pendiente", classes: "bg-amber-50 text-amber-600 border-amber-200" },
        paid: { label: "Pagado", classes: "bg-blue-50 text-blue-600 border-blue-200" },
        shipped: { label: "Enviado", classes: "bg-purple-50 text-purple-600 border-purple-200" },
        delivered: { label: "Entregado", classes: "bg-green-50 text-green-600 border-green-200" },
        cancelled: { label: "Cancelado", classes: "bg-red-50 text-red-500 border-red-200" },
    };

    const STATUS_OPTIONS = Object.entries(STATUS_CONFIG).map(([value, { label }]) => ({ value, label }));

    // ── Fetch all orders ──
    const fetchOrders = useCallback(async () => {
        setLoading(true);
        try {
            const res = await fetch(`${API}/orders/admin`);
            if (!res.ok) throw new Error("Error al obtener órdenes");
            const data = await res.json();
            setOrders(data);
        } catch (err) {
            setErrorMsg(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchOrders(); }, [fetchOrders]);

    // ── Stats ──
    const totalRevenue = orders
        .filter(o => o.status !== "cancelled")
        .reduce((acc, o) => acc + o.total, 0);

    // ── Filter ──
    const filtered = useMemo(() => {
        return orders.filter(order => {
            const matchStatus = statusFilter === "all" || order.status === statusFilter;
            const matchQuery = !query.trim() ||
                order._id.toLowerCase().includes(query.toLowerCase()) ||
                order.shippingAddress?.city?.toLowerCase().includes(query.toLowerCase());
            return matchStatus && matchQuery;
        });
    }, [orders, query, statusFilter]);

    // ── Delete ──
    const handleDelete = async () => {
        if (!toDelete) return;
        setDeleting(true);
        try {
            const res = await fetch(`${API}/orders/${toDelete._id}`, { method: "DELETE" });
            if (!res.ok) throw new Error("Error al eliminar la orden");
            setOrders(prev => prev.filter(o => o._id !== toDelete._id));
            setToDelete(null);
        } catch (err) {
            setErrorMsg(err.message);
            setToDelete(null);
        } finally {
            setDeleting(false);
        }
    };

    // ── Update status ──
    const handleStatusChange = async (orderId, newStatus) => {
        setUpdatingId(orderId);
        try {
            const res = await fetch(`${API}/orders/${orderId}/status`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: newStatus })
            });
            if (!res.ok) throw new Error("Error al actualizar el status");
            setOrders(prev =>
                prev.map(o => o._id === orderId ? { ...o, status: newStatus } : o)
            );
        } catch (err) {
            setErrorMsg(err.message);
        } finally {
            setUpdatingId(null);
        }
    };

    return (
        <>
            {toDelete && (
                <ConfirmModal
                    order={toDelete}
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
                            Órdenes
                            {!loading && (
                                <span className="ml-2 text-sm font-normal text-stone-400">
                                    ({orders.length})
                                </span>
                            )}
                        </h1>

                        {/* Stats */}
                        <div className="flex items-center gap-4 mt-3">
                            <div className="border border-stone-200 rounded-md px-3 py-2">
                                <p className="text-[10px] uppercase tracking-[0.25em] text-stone-400 mb-1">
                                    Ingresos totales
                                </p>
                                <p className="text-sm text-stone-800 font-medium tracking-wide">
                                    {formatPrice(totalRevenue)}
                                </p>
                            </div>
                            <div className="border border-stone-200 rounded-md px-3 py-2">
                                <p className="text-[10px] uppercase tracking-[0.25em] text-stone-400 mb-1">
                                    Pendientes
                                </p>
                                <p className="text-sm text-amber-600 font-medium tracking-wide">
                                    {orders.filter(o => o.status === "pending" || o.status === "paid").length}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-3 mb-6">

                    {/* Search */}
                    <div className="relative max-w-sm w-full">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none"
                            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                        </svg>
                        <input
                            type="search"
                            placeholder="Buscar por ID o ciudad..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="w-full pl-9 pr-4 py-2.5 border border-stone-200 rounded-xl text-sm
                                bg-white outline-none focus:border-stone-900 focus:ring-2 focus:ring-stone-100
                                placeholder:text-stone-300 transition-all duration-200"
                        />
                    </div>

                    {/* Status filter */}
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="text-sm border border-stone-200 rounded-xl px-4 py-2.5 text-stone-600
                            bg-white focus:outline-none focus:border-stone-900 transition-all duration-200"
                    >
                        <option value="all">Todos los estados</option>
                        {STATUS_OPTIONS.map(({ value, label }) => (
                            <option key={value} value={value}>{label}</option>
                        ))}
                    </select>
                </div>

                {/* Error banner */}
                {errorMsg && (
                    <div className="mb-6 flex items-center gap-2.5 bg-red-50 border border-red-200
                        text-red-600 text-sm rounded-xl px-4 py-3">
                        <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01" />
                        </svg>
                        {errorMsg}
                        <button onClick={() => setErrorMsg("")} className="ml-auto opacity-50 hover:opacity-100 transition">
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                )}

                {/* Grid */}
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {loading ? (
                        [...Array(6)].map((_, i) => <SkeletonRow key={i} />)
                    ) : filtered.length > 0 ? (
                        filtered.map(order => (
                            <OrderCard
                                key={order._id}
                                order={order}
                                onDelete={setToDelete}
                                onStatusChange={handleStatusChange}
                                updatingId={updatingId}
                            />
                        ))
                    ) : (
                        <EmptyState query={query} />
                    )}
                </div>
            </div>
        </>
    );
};

export default AdminOrders;