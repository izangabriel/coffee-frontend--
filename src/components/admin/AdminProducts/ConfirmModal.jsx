import React from 'react'

const ConfirmModal = ({ product, onConfirm, onCancel, deleting }) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <div
                className="absolute inset-0 bg-black/30 backdrop-blur-sm"
                onClick={onCancel}
            />
            <div className="relative bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full">
                <div className="flex flex-col items-center text-center gap-4">

                    <div className="w-12 h-12 rounded-full bg-red-50 border border-red-100
                    flex items-center justify-center">
                        <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round"
                                d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916" />
                        </svg>
                    </div>

                    <div>
                        <h3 className="text-base font-medium text-stone-900 mb-1">
                            Eliminar producto
                        </h3>
                        <p className="text-sm text-stone-500 leading-relaxed">
                            ¿Seguro que quieres eliminar{" "}
                            <span className="font-medium text-stone-700">
                                "{product?.name}"
                            </span>
                            ? Esta acción no se puede deshacer.
                        </p>
                    </div>

                    <div className="flex gap-3 w-full mt-2">
                        <button
                            onClick={onCancel}
                            disabled={deleting}
                            className="flex-1 py-2.5 rounded-xl text-sm border border-stone-200
                            text-stone-600 hover:border-stone-400 transition-all duration-200
                            disabled:opacity-50"
                        >
                            Cancelar
                        </button>

                        <button
                            onClick={onConfirm}
                            disabled={deleting}
                            className="flex-1 py-2.5 rounded-xl text-sm bg-red-500 text-white
                            hover:bg-red-600 transition-all duration-200 disabled:opacity-60
                            disabled:cursor-not-allowed"
                        >
                            {deleting ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="w-3.5 h-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                                    </svg>
                                    Eliminando...
                                </span>
                            ) : "Eliminar"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ConfirmModal