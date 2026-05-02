import React from 'react'

const EmptyState = ({ query }) => (
    <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
        <div className="w-14 h-14 rounded-full bg-stone-100 flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-stone-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round"
                    d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5" />
            </svg>
        </div>
        <p className="text-sm font-medium text-stone-600">Sin productos</p>
        <p className="text-xs text-stone-400 mt-1">
            {query
                ? `No hay resultados para "${query}"`
                : "Aún no has creado ningún producto"
            }
        </p>
    </div>
);

export default EmptyState