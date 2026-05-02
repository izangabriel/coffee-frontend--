import { useState, useEffect, useCallback } from "react";
import API from "../services/api";

const formatPrice = (amount) =>
    amount?.toLocaleString("es-MX", { style: "currency", currency: "MXN" }) ?? "$0.00";

const StatCard = ({ label, value, sub, color = "text-stone-900" }) => (
    <div className="bg-white rounded-2xl border border-stone-100 p-5 flex flex-col gap-2
        hover:shadow-lg hover:shadow-stone-100 transition-all duration-300">
        <p className="text-[10px] uppercase tracking-[0.25em] text-stone-400">{label}</p>
        <p className={`text-2xl font-semibold tracking-tight ${color}`}>{value}</p>
        {sub && <p className="text-xs text-stone-400">{sub}</p>}
    </div>
);

const SkeletonStat = () => (
    <div className="bg-white rounded-2xl border border-stone-100 p-5 animate-pulse flex flex-col gap-2">
        <div className="h-2 bg-stone-100 rounded-full w-1/2" />
        <div className="h-7 bg-stone-100 rounded-full w-3/4" />
        <div className="h-2 bg-stone-100 rounded-full w-1/3" />
    </div>
);

const STATUS_CONFIG = {
    pending: { label: "Pendiente", color: "bg-amber-400" },
    paid: { label: "Pagado", color: "bg-blue-400" },
    shipped: { label: "Enviado", color: "bg-purple-400" },
    delivered: { label: "Entregado", color: "bg-green-400" },
    cancelled: { label: "Cancelado", color: "bg-red-400" },
};

const AdminDashboard = () => {
    const [users, setUsers] = useState([]);
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [errorMsg, setErrorMsg] = useState("");

    const fetchAll = useCallback(async () => {
        setLoading(true);
        try {
            const [usersRes, productsRes, ordersRes] = await Promise.all([
                fetch(`${API}/users`),
                fetch(`${API}/products`),
                fetch(`${API}/orders/admin`)
            ]);

            if (!usersRes.ok || !productsRes.ok || !ordersRes.ok) {
                throw new Error("Error al obtener datos del dashboard");
            }

            const [usersData, productsData, ordersData] = await Promise.all([
                usersRes.json(),
                productsRes.json(),
                ordersRes.json()
            ]);

            setUsers(usersData);
            setProducts(productsData);
            setOrders(ordersData);
        } catch (err) {
            setErrorMsg(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchAll(); }, [fetchAll]);

    // ── Métricas ──
    const totalRevenue = orders
        .filter(o => o.status !== "cancelled")
        .reduce((acc, o) => acc + o.total, 0);

    const inventoryValue = products
        .reduce((acc, p) => acc + p.price * p.stock, 0);

    const lowStockCount = products.filter(p => p.stock <= 5).length;

    const ordersByStatus = Object.keys(STATUS_CONFIG).map(status => ({
        status,
        label: STATUS_CONFIG[status].label,
        color: STATUS_CONFIG[status].color,
        count: orders.filter(o => o.status === status).length
    }));

    // Productos más vendidos
    const topProducts = (() => {
        const map = {};
        orders.forEach(order => {
            order.items?.forEach(item => {
                if (!map[item.name]) map[item.name] = { name: item.name, qty: 0, revenue: 0 };
                map[item.name].qty += item.quantity;
                map[item.name].revenue += item.price * item.quantity;
            });
        });
        return Object.values(map).sort((a, b) => b.qty - a.qty).slice(0, 5);
    })();

    // Órdenes recientes
    const recentOrders = [...orders]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);

    return (
        <div className="p-6 md:p-10 max-w-7xl mx-auto">

            {/* Header */}
            <div className="mb-8">
                <p className="text-[11px] uppercase tracking-[0.35em] text-stone-400 mb-1">
                    Panel admin
                </p>
                <h1 className="text-2xl font-light text-stone-900 tracking-tight">
                    Dashboard
                </h1>
            </div>

            {/* Error */}
            {errorMsg && (
                <div className="mb-6 flex items-center gap-2.5 bg-red-50 border border-red-200
                    text-red-600 text-sm rounded-xl px-4 py-3">
                    {errorMsg}
                    <button onClick={() => setErrorMsg("")} className="ml-auto opacity-50 hover:opacity-100 transition">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            )}

            {/* Stats grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {loading ? (
                    [...Array(4)].map((_, i) => <SkeletonStat key={i} />)
                ) : (
                    <>
                        <StatCard
                            label="Ingresos totales"
                            value={formatPrice(totalRevenue)}
                            sub={`${orders.filter(o => o.status !== "cancelled").length} órdenes`}
                        />
                        <StatCard
                            label="Usuarios"
                            value={users.length}
                            sub={`${users.filter(u => u.rol === "admin").length} admins`}
                        />
                        <StatCard
                            label="Productos"
                            value={products.length}
                            sub={lowStockCount > 0 ? `${lowStockCount} con stock bajo` : "Stock en buen nivel"}
                            color={lowStockCount > 0 ? "text-amber-500" : "text-stone-900"}
                        />
                        <StatCard
                            label="Valor de inventario"
                            value={formatPrice(inventoryValue)}
                            sub="Basado en stock actual"
                        />
                    </>
                )}
            </div>

            <div className="grid lg:grid-cols-2 gap-6 mb-6">

                {/* Órdenes por status */}
                <div className="bg-white rounded-2xl border border-stone-100 p-5">
                    <h2 className="text-sm font-medium text-stone-800 mb-4">Órdenes por estado</h2>
                    {loading ? (
                        <div className="space-y-3">
                            {[...Array(5)].map((_, i) => (
                                <div key={i} className="flex items-center gap-3 animate-pulse">
                                    <div className="w-2 h-2 rounded-full bg-stone-100" />
                                    <div className="h-2 bg-stone-100 rounded-full flex-1" />
                                    <div className="h-2 bg-stone-100 rounded-full w-6" />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {ordersByStatus.map(({ status, label, color, count }) => (
                                <div key={status} className="flex items-center gap-3">
                                    <div className={`w-2 h-2 rounded-full shrink-0 ${color}`} />
                                    <div className="flex-1">
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-stone-600">{label}</span>
                                            <span className="text-stone-400">{count}</span>
                                        </div>
                                        <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full ${color}`}
                                                style={{ width: orders.length ? `${(count / orders.length) * 100}%` : "0%" }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Productos más vendidos */}
                <div className="bg-white rounded-2xl border border-stone-100 p-5">
                    <h2 className="text-sm font-medium text-stone-800 mb-4">Productos más vendidos</h2>
                    {loading ? (
                        <div className="space-y-3">
                            {[...Array(5)].map((_, i) => (
                                <div key={i} className="flex items-center gap-3 animate-pulse">
                                    <div className="h-3 bg-stone-100 rounded-full flex-1" />
                                    <div className="h-3 bg-stone-100 rounded-full w-12" />
                                </div>
                            ))}
                        </div>
                    ) : topProducts.length > 0 ? (
                        <div className="space-y-3">
                            {topProducts.map((product, i) => (
                                <div key={i} className="flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-2 min-w-0">
                                        <span className="text-[10px] text-stone-400 w-4 shrink-0">
                                            {i + 1}
                                        </span>
                                        <p className="text-xs text-stone-700 truncate">{product.name}</p>
                                    </div>
                                    <div className="flex items-center gap-3 shrink-0">
                                        <span className="text-xs text-stone-400">{product.qty} uds</span>
                                        <span className="text-xs font-medium text-stone-700">
                                            {formatPrice(product.revenue)}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-xs text-stone-400 text-center py-6">
                            Aún no hay ventas registradas
                        </p>
                    )}
                </div>
            </div>

            {/* Órdenes recientes */}
            <div className="bg-white rounded-2xl border border-stone-100 p-5">
                <h2 className="text-sm font-medium text-stone-800 mb-4">Órdenes recientes</h2>
                {loading ? (
                    <div className="space-y-3">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className="flex items-center gap-4 animate-pulse">
                                <div className="h-3 bg-stone-100 rounded-full w-24" />
                                <div className="h-3 bg-stone-100 rounded-full flex-1" />
                                <div className="h-5 bg-stone-100 rounded-full w-16" />
                                <div className="h-3 bg-stone-100 rounded-full w-16" />
                            </div>
                        ))}
                    </div>
                ) : recentOrders.length > 0 ? (
                    <div className="space-y-3">
                        {recentOrders.map(order => {
                            const config = STATUS_CONFIG[order.status];
                            return (
                                <div key={order._id} className="flex items-center gap-4 py-2 border-b border-stone-50 last:border-0">
                                    <p className="text-xs font-mono text-stone-500 shrink-0">
                                        #{order._id.slice(-8)}
                                    </p>
                                    <p className="text-xs text-stone-500 truncate flex-1">
                                        {order.shippingAddress?.city}, {order.shippingAddress?.state}
                                    </p>
                                    <span className={`text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border font-medium shrink-0
                                        ${order.status === "delivered" ? "bg-green-50 text-green-600 border-green-200" :
                                            order.status === "cancelled" ? "bg-red-50 text-red-500 border-red-200" :
                                                order.status === "shipped" ? "bg-purple-50 text-purple-600 border-purple-200" :
                                                    order.status === "paid" ? "bg-blue-50 text-blue-600 border-blue-200" :
                                                        "bg-amber-50 text-amber-600 border-amber-200"}`}>
                                        {config?.label ?? order.status}
                                    </span>
                                    <p className="text-xs font-medium text-stone-700 shrink-0">
                                        {formatPrice(order.total)}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <p className="text-xs text-stone-400 text-center py-6">
                        Aún no hay órdenes registradas
                    </p>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;