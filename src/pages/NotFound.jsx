import { Link, useNavigate } from "react-router-dom";

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 py-24">
            <p className="text-[120px] md:text-[160px] font-light text-stone-100 leading-none select-none">
                404
            </p>

            <div className="w-14 h-14 rounded-full bg-stone-100 flex items-center justify-center -mt-6 mb-6">
                <svg className="w-6 h-6 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round"
                        d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
                </svg>
            </div>

            <h1 className="text-2xl font-light text-stone-800 tracking-tight mb-2">
                Página no encontrada
            </h1>
            <p className="text-sm text-stone-400 max-w-xs leading-relaxed mb-10">
                La página que buscas no existe o fue movida a otra dirección.
            </p>

            <div className="flex items-center gap-4 flex-wrap justify-center">
                <button
                    onClick={() => navigate(-1)}
                    className="inline-flex items-center gap-2 text-sm text-stone-500
                        border border-stone-200 px-5 py-2.5 rounded-full
                        hover:border-stone-400 hover:text-stone-800
                        transition-all duration-200"
                >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                    Volver
                </button>

                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-sm bg-stone-900 text-white
                        px-5 py-2.5 rounded-full
                        hover:bg-stone-700 active:scale-[0.97]
                        transition-all duration-200"
                >
                    Ir al inicio
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                </Link>
            </div>
        </div>
    );
};

export default NotFound;