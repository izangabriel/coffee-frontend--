import React, { useState } from 'react'
import StatusBadge from './StatusBadge';

const OrderCard = ({ order, onDelete, onStatusChange, updatingId }) => {
    const [expanded, setExpanded] = useState(false);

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
    return (
        <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden
            hover:shadow-lg hover:shadow-stone-100 transition-all duration-300">

            {/* Header */}
            <div className="p-5 flex flex-col gap-3">
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-stone-400 mb-1">
                            Orden
                        </p>
                        <p className="text-sm font-mono font-medium text-stone-700">
                            #{order._id.slice(-10)}
                        </p>
                    </div>
                    <StatusBadge status={order.status} />
                </div>

                {/* Info row */}
                <div className="flex flex-wrap gap-4 text-xs text-stone-400">
                    <span className="flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 9v7.5" />
                        </svg>
                        {formatDate(order.createdAt)}
                    </span>
                    <span className="flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
                        </svg>
                        {order.items.length} {order.items.length === 1 ? "producto" : "productos"}
                    </span>
                    <span className="font-medium text-stone-700 ml-auto">
                        {formatPrice(order.total)}
                    </span>
                </div>

                {/* Shipping address */}
                <p className="text-xs text-stone-400 truncate">
                    📍 {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state}
                </p>
            </div>

            {/* Expandable items */}
            {expanded && (
                <div className="px-5 pb-4 border-t border-stone-50 pt-4 space-y-3">
                    {order.items.map((item, i) => (
                        <div key={i} className="flex items-center gap-3">
                            {item.image && (
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-10 h-10 rounded-xl object-cover bg-stone-100 shrink-0"
                                />
                            )}
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-medium text-stone-800 truncate">{item.name}</p>
                                <p className="text-[10px] text-stone-400">x{item.quantity}</p>
                            </div>
                            <p className="text-xs font-medium text-stone-700">
                                {formatPrice(item.price * item.quantity)}
                            </p>
                        </div>
                    ))}
                </div>
            )}

            {/* Footer actions */}
            <div className="px-5 py-4 border-t border-stone-50 flex flex-wrap items-center gap-2">

                {/* Toggle items */}
                <button
                    onClick={() => setExpanded(p => !p)}
                    className="text-xs text-stone-400 hover:text-stone-700 transition-colors underline"
                >
                    {expanded ? "Ocultar productos" : "Ver productos"}
                </button>

                <div className="ml-auto flex items-center gap-2">
                    {/* Status selector */}
                    <select
                        value={order.status}
                        disabled={updatingId === order._id}
                        onChange={(e) => onStatusChange(order._id, e.target.value)}
                        className="text-xs border border-stone-200 rounded-xl px-3 py-2 text-stone-600
                            bg-white focus:outline-none focus:border-stone-900 transition-all duration-200
                            disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {STATUS_OPTIONS.map(({ value, label }) => (
                            <option key={value} value={value}>{label}</option>
                        ))}
                    </select>

                    {/* Delete button */}
                    <button
                        onClick={() => onDelete(order)}
                        className="py-2 px-3 rounded-xl text-xs border border-red-100 text-red-400
                            hover:bg-red-50 hover:border-red-300 transition-all duration-200"
                    >
                        Eliminar
                    </button>
                </div>
            </div>
        </div>
    );
}

export default OrderCard