import React from 'react'
import QuantityControl from './QuantityControl';

const CartItem = ({ item, onIncrease, onDecrease, onRemove, removing }) => {
    const subtotal = (item.product.price || 0) * item.quantity;
    const formatPrice = (amount) =>
        amount.toLocaleString("es-MX", { style: "currency", currency: "MXN" });

    return (
        <div
            className={`flex gap-4 transition-all duration-300 ${removing ? "opacity-0 scale-95" : "opacity-100 scale-100"
                }`}
        >
            {/* Image */}
            <div className="relative shrink-0">
                <img
                    src={item.product.images?.[0]?.url || "/placeholder.png"}
                    alt={item.product.name}
                    loading="lazy"
                    className="w-20 h-20 object-cover rounded-2xl bg-gray-100"
                />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-medium text-gray-900 leading-snug truncate">
                        {item.product.name}
                    </h3>

                    <button
                        onClick={onRemove}
                        aria-label={`Eliminar ${item.product.name}`}
                        className="shrink-0 text-gray-300 hover:text-red-400 transition-colors duration-150 mt-0.5"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="flex items-center justify-between mt-2">
                    <QuantityControl
                        quantity={item.quantity}
                        onIncrease={onIncrease}
                        onDecrease={onDecrease}
                    />
                    <span className="text-sm font-medium text-gray-900">
                        {formatPrice(subtotal)}
                    </span>
                </div>
            </div>
        </div>
    );
}

export default CartItem