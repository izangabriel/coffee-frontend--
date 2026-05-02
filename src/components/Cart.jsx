import { useMemo, useState } from "react";
import { useCart } from "../contexts/CartContext";
import { useNavigate } from "react-router-dom";
import CartItem from "./cart/CartItem";
import EmptyCart from "./cart/EmptyCart";
import LoadingSkeleton from "./cart/LoadingSkeleton";

const Cart = () => {
    const { cart, loading, removeFromCart, updateQuantity, clearCart } = useCart();
    const navigate = useNavigate();

    const formatPrice = (amount) => amount.toLocaleString("es-MX", { style: "currency", currency: "MXN" });

    const [removingId, setRemovingId] = useState(null);

    const validItems = useMemo(
        () => cart?.items?.filter((item) => item.product) ?? [],
        [cart?.items]
    );

    const total = useMemo(
        () => validItems.reduce((acc, item) => acc + (item.product.price || 0) * item.quantity, 0),
        [validItems]
    );

    const itemCount = useMemo(
        () => validItems.reduce((acc, item) => acc + item.quantity, 0),
        [validItems]
    );

    const handleRemove = async (productId) => {
        setRemovingId(productId);

        setTimeout(() => {
            removeFromCart(productId);
            setRemovingId(null);
        }, 250);
    };

    const handleCheckout = () => {
        navigate("/checkout");
    };

    return (
        <div className="h-full flex flex-col bg-white">
            <div className="px-6 py-5 border-b border-gray-100 shrink-0">
                <div className="flex items-baseline justify-between">
                    <h2 className="text-base font-medium tracking-wide text-gray-900">
                        Tu pedido
                    </h2>
                    {itemCount > 0 && (
                        <span className="text-xs text-gray-400 tracking-wide">
                            {itemCount} {itemCount === 1 ? "producto" : "productos"}
                        </span>
                    )}
                </div>
            </div>

            {loading ? (
                <LoadingSkeleton />
            ) : validItems.length > 0 ? (
                <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
                    {validItems.map((item) => (
                        <CartItem
                            key={item.product._id}
                            item={item}
                            removing={removingId === item.product._id}
                            onIncrease={() => updateQuantity(item.product._id, item.quantity + 1)}
                            onDecrease={() =>
                                item.quantity === 1
                                    ? handleRemove(item.product._id)
                                    : updateQuantity(item.product._id, item.quantity - 1)
                            }
                            onRemove={() => handleRemove(item.product._id)}
                        />
                    ))}
                </div>
            ) : (
                <EmptyCart />
            )}

            {!loading && validItems.length > 0 && (
                <div className="px-6 py-5 border-t border-gray-100 shrink-0 space-y-4">
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs text-gray-400">
                            <span>Subtotal</span>
                            <span>{formatPrice(total)}</span>
                        </div>
                        <div className="flex justify-between text-xs text-gray-400">
                            <span>Envío</span>
                            <span className="text-green-500">Gratis</span>
                        </div>
                        <div className="flex justify-between text-sm font-medium text-gray-900 pt-2 border-t border-gray-100">
                            <span>Total</span>
                            <span>{formatPrice(total)}</span>
                        </div>
                    </div>

                    <button
                        onClick={handleCheckout}
                        className="w-full py-3 bg-gray-900 text-white text-sm tracking-widest uppercase rounded-xl
                            hover:bg-gray-700 active:scale-[0.98] transition-all duration-200"
                    >
                        Finalizar pedido
                    </button>

                    <button
                        onClick={clearCart}
                        className="w-full py-2 text-xs text-gray-400 hover:text-red-400 tracking-wide transition-colors duration-200"
                    >
                        Vaciar carrito
                    </button>
                </div>
            )}
        </div>
    );
};

export default Cart;