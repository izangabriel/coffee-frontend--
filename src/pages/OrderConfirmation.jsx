import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { getOrderById } from "../services/orderService";


const OrderConfirmation = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const formatPrice = (amount) =>
        amount.toLocaleString("es-MX", { style: "currency", currency: "MXN" });

    useEffect(() => {
        if (!user?._id) {
            navigate("/auth");
            return;
        }

        const fetchOrder = async () => {
            try {
                const data = await getOrderById(user._id, id);
                setOrder(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchOrder();
    }, [id, user]);

    if (loading) {
        return (
            <div className="max-w-2xl mx-auto px-6 py-12">
                <div className="animate-pulse space-y-4">
                    <div className="h-8 bg-gray-100 rounded-full w-1/2" />
                    <div className="h-4 bg-gray-100 rounded-full w-3/4" />
                    <div className="h-4 bg-gray-100 rounded-full w-1/2" />
                </div>
            </div>
        );
    }

    if (error || !order) {
        return (
            <div className="max-w-2xl mx-auto px-6 py-12 text-center">
                <p className="text-red-500 mb-4">{error || "Orden no encontrada"}</p>
                <Link to="/" className="text-stone-600 underline text-sm">
                    Volver al inicio
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto px-6 py-12">

            {/* Encabezado */}
            <div className="text-center mb-10">
                <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h1 className="text-2xl font-semibold text-stone-800">¡Pago exitoso!</h1>
                <p className="text-stone-500 text-sm mt-2">
                    Tu orden ha sido confirmada y está siendo procesada.
                </p>
                <p className="text-xs text-stone-400 mt-1 font-mono">
                    Orden #{order._id}
                </p>
            </div>

            {/* Productos */}
            <div className="border border-stone-100 rounded-2xl overflow-hidden mb-6">
                <div className="px-5 py-4 border-b border-stone-100 bg-stone-50">
                    <h2 className="text-sm font-medium text-stone-700">Productos</h2>
                </div>

                <div className="divide-y divide-stone-100">
                    {order.items.map((item, index) => (
                        <div key={index} className="flex items-center gap-4 px-5 py-4">
                            {item.image && (
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-12 h-12 object-cover rounded-xl bg-gray-100 shrink-0"
                                />
                            )}
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-stone-800 truncate">{item.name}</p>
                                <p className="text-xs text-stone-400">x{item.quantity}</p>
                            </div>
                            <p className="text-sm font-medium text-stone-800">
                                {formatPrice(item.price * item.quantity)}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Total */}
                <div className="px-5 py-4 border-t border-stone-100 bg-stone-50 flex justify-between">
                    <span className="text-sm font-medium text-stone-700">Total</span>
                    <span className="text-sm font-bold text-stone-900">{formatPrice(order.total)}</span>
                </div>
            </div>

            {/* Dirección de envío */}
            <div className="border border-stone-100 rounded-2xl overflow-hidden mb-8">
                <div className="px-5 py-4 border-b border-stone-100 bg-stone-50">
                    <h2 className="text-sm font-medium text-stone-700">Dirección de envío</h2>
                </div>
                <div className="px-5 py-4 text-sm text-stone-600 space-y-1">
                    <p>{order.shippingAddress.street}</p>
                    <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
                    <p>{order.shippingAddress.country}</p>
                </div>
            </div>

            {/* Acciones */}
            <div className="flex flex-col sm:flex-row gap-3">
                <Link
                    to="/products"
                    className="flex-1 text-center py-3 bg-stone-900 text-white text-sm rounded-xl hover:bg-black transition font-medium"
                >
                    Seguir comprando
                </Link>
                <Link
                    to="/"
                    className="flex-1 text-center py-3 border border-stone-200 text-stone-600 text-sm rounded-xl hover:bg-stone-50 transition"
                >
                    Ir al inicio
                </Link>
            </div>
        </div>
    );
};

export default OrderConfirmation;