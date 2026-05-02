import React from 'react'

const QuantityControl = ({ quantity, onIncrease, onDecrease }) => {
    return (
        <div className="flex items-center gap-2 bg-gray-50 rounded-full px-1 py-1 w-fit">
            <button
                onClick={onDecrease}
                aria-label="Disminuir cantidad"
                className="w-6 h-6 rounded-full flex items-center justify-center text-gray-500
                hover:bg-white hover:shadow-sm hover:text-black transition-all duration-150"
            >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
                </svg>
            </button>

            <span className="text-sm font-medium text-gray-800 w-4 text-center select-none">
                {quantity}
            </span>

            <button
                onClick={onIncrease}
                aria-label="Aumentar cantidad"
                className="w-6 h-6 rounded-full flex items-center justify-center text-gray-500
                hover:bg-white hover:shadow-sm hover:text-black transition-all duration-150"
            >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
            </button>
        </div>
    )
}

export default QuantityControl