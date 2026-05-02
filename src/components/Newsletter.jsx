import React, { useState } from 'react'

export const Newsletter = () => {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState(null); // null | "success" | "error"
    const [loading, setLoading] = useState(false);

    const isValidEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isValidEmail(email)) {
            setStatus("error");
            return;
        }
        setLoading(true);
        // Replace with your newsletter API call
        await new Promise((res) => setTimeout(res, 800));
        setStatus("success");
        setEmail("");
        setLoading(false);
    };

    return (
        <div className="mt-4">
            <h3 className="text-white text-sm font-medium tracking-wide mb-1">
                Newsletter
            </h3>
            <p className="text-sm text-stone-500 mb-4 leading-relaxed">
                Novedades, ofertas y lanzamientos exclusivos.
            </p>

            {status === "success" ? (
                <div className="flex items-center gap-2.5 text-sm text-green-400 bg-green-400/10
                    border border-green-400/20 rounded-xl px-4 py-3">
                    <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    ¡Suscrito exitosamente!
                </div>
            ) : (
                <form onSubmit={handleSubmit} noValidate>
                    <div className={`flex w-full max-w-sm overflow-hidden rounded-xl border transition-all duration-200
                        focus-within:ring-2 focus-within:ring-amber-500/50
                        ${status === "error" ? "border-red-500/50" : "border-stone-700"}`}
                    >
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                if (status === "error") setStatus(null);
                            }}
                            placeholder="Tu correo electrónico"
                            aria-label="Correo electrónico para newsletter"
                            className="w-full bg-transparent px-4 py-2.5 text-sm outline-none
                                placeholder:text-stone-600 text-stone-300"
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="shrink-0 bg-amber-600 hover:bg-amber-500 disabled:opacity-60
                                px-4 text-sm font-medium text-white transition-colors duration-200"
                        >
                            {loading ? (
                                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                                </svg>
                            ) : "→"}
                        </button>
                    </div>
                    {status === "error" && (
                        <p className="text-xs text-red-400 mt-2 pl-1">
                            Ingresa un correo válido.
                        </p>
                    )}
                </form>
            )}
        </div>
    );
}
