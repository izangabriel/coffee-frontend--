import { useState, useMemo, useEffect, useCallback } from "react";
import API from "../services/api";

const AVATAR_COLORS = ["#6F4E37", "#A0522D", "#8B6914", "#5C4033", "#7B5B3A"];

const getAvatarColor = (name = "") => {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
};

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [query, setQuery] = useState("");
    const [rolFilter, setRolFilter] = useState("all");
    const [toDelete, setToDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");

    const fetchUsers = useCallback(async () => {
        setLoading(true);
        try {
            const res = await fetch(`${API}/users`);
            if (!res.ok) throw new Error("Error al obtener usuarios");
            const data = await res.json();
            setUsers(data);
        } catch (err) {
            setErrorMsg(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchUsers(); }, [fetchUsers]);

    const filtered = useMemo(() => {
        return users.filter(user => {
            const matchRol = rolFilter === "all" || user.rol === rolFilter;
            const matchQuery = !query.trim() ||
                user.name?.toLowerCase().includes(query.toLowerCase()) ||
                user.email?.toLowerCase().includes(query.toLowerCase());
            return matchRol && matchQuery;
        });
    }, [users, query, rolFilter]);

    const handleDelete = async () => {
        if (!toDelete) return;
        setDeleting(true);
        try {
            const res = await fetch(`${API}/users/${toDelete._id}`, { method: "DELETE" });
            if (!res.ok) throw new Error("Error al eliminar el usuario");
            setUsers(prev => prev.filter(u => u._id !== toDelete._id));
            setToDelete(null);
        } catch (err) {
            setErrorMsg(err.message);
            setToDelete(null);
        } finally {
            setDeleting(false);
        }
    };

    return (
        <>
            {/* Modal confirmación */}
            {toDelete && (
                <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                    <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setToDelete(null)} />
                    <div className="relative bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full">
                        <div className="flex flex-col items-center text-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-red-50 border border-red-100 flex items-center justify-center">
                                <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round"
                                        d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-base font-medium text-stone-900 mb-1">Eliminar usuario</h3>
                                <p className="text-sm text-stone-500 leading-relaxed">
                                    ¿Seguro que quieres eliminar a{" "}
                                    <span className="font-medium text-stone-700">"{toDelete?.name}"</span>?
                                    Esta acción no se puede deshacer.
                                </p>
                            </div>
                            <div className="flex gap-3 w-full mt-2">
                                <button
                                    onClick={() => setToDelete(null)}
                                    disabled={deleting}
                                    className="flex-1 py-2.5 rounded-xl text-sm border border-stone-200
                                        text-stone-600 hover:border-stone-400 transition-all duration-200 disabled:opacity-50"
                                >
                                    Cancelar
                                </button>
                                <button
                                    onClick={handleDelete}
                                    disabled={deleting}
                                    className="flex-1 py-2.5 rounded-xl text-sm bg-red-500 text-white
                                        hover:bg-red-600 transition-all duration-200 disabled:opacity-60"
                                >
                                    {deleting ? "Eliminando..." : "Eliminar"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="p-6 md:p-10 max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.35em] text-stone-400 mb-1">
                            Panel admin
                        </p>
                        <h1 className="text-2xl font-light text-stone-900 tracking-tight">
                            Usuarios
                            {!loading && (
                                <span className="ml-2 text-sm font-normal text-stone-400">
                                    ({users.length})
                                </span>
                            )}
                        </h1>
                        <div className="flex items-center gap-4 mt-3">
                            <div className="border border-stone-200 rounded-md px-3 py-2">
                                <p className="text-[10px] uppercase tracking-[0.25em] text-stone-400 mb-1">Usuarios</p>
                                <p className="text-sm text-stone-800 font-medium tracking-wide">
                                    {users.filter(u => u.rol === "user").length}
                                </p>
                            </div>
                            <div className="border border-stone-200 rounded-md px-3 py-2">
                                <p className="text-[10px] uppercase tracking-[0.25em] text-stone-400 mb-1">Admins</p>
                                <p className="text-sm text-stone-800 font-medium tracking-wide">
                                    {users.filter(u => u.rol === "admin").length}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-3 mb-6">
                    <div className="relative max-w-sm w-full">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none"
                            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                        </svg>
                        <input
                            type="search"
                            placeholder="Buscar por nombre o email..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="w-full pl-9 pr-4 py-2.5 border border-stone-200 rounded-xl text-sm
                                bg-white outline-none focus:border-stone-900 focus:ring-2 focus:ring-stone-100
                                placeholder:text-stone-300 transition-all duration-200"
                        />
                    </div>
                    <select
                        value={rolFilter}
                        onChange={(e) => setRolFilter(e.target.value)}
                        className="text-sm border border-stone-200 rounded-xl px-4 py-2.5 text-stone-600
                            bg-white focus:outline-none focus:border-stone-900 transition-all duration-200"
                    >
                        <option value="all">Todos los roles</option>
                        <option value="user">Usuario</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>

                {/* Error banner */}
                {errorMsg && (
                    <div className="mb-6 flex items-center gap-2.5 bg-red-50 border border-red-200
                        text-red-600 text-sm rounded-xl px-4 py-3">
                        <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01" />
                        </svg>
                        {errorMsg}
                        <button onClick={() => setErrorMsg("")} className="ml-auto opacity-50 hover:opacity-100 transition">
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                )}

                {/* Grid */}
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {loading ? (
                        [...Array(6)].map((_, i) => (
                            <div key={i} className="bg-white rounded-2xl border border-stone-100 p-5 animate-pulse flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-stone-100 shrink-0" />
                                <div className="flex-1 space-y-2">
                                    <div className="h-3 bg-stone-100 rounded-full w-1/2" />
                                    <div className="h-3 bg-stone-100 rounded-full w-3/4" />
                                </div>
                                <div className="h-5 w-16 bg-stone-100 rounded-full" />
                            </div>
                        ))
                    ) : filtered.length > 0 ? (
                        filtered.map(user => (
                            <div
                                key={user._id}
                                className="group bg-white rounded-2xl border border-stone-100
                                    overflow-hidden hover:shadow-lg hover:shadow-stone-100
                                    transition-all duration-300 flex flex-col"
                            >
                                <div className="p-5 flex flex-col gap-4 flex-1">

                                    {/* Avatar + info */}
                                    <div className="flex items-center gap-3">
                                        <div
                                            className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                                            style={{ backgroundColor: getAvatarColor(user.name) }}
                                        >
                                            {user.name?.charAt(0).toUpperCase()}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-sm font-medium text-stone-900 truncate">{user.name}</p>
                                            <p className="text-xs text-stone-400 truncate">{user.email}</p>
                                        </div>
                                        <span className={`text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border font-medium shrink-0
                                            ${user.rol === "admin"
                                                ? "bg-stone-900 text-white border-stone-900"
                                                : "bg-stone-100 text-stone-600 border-stone-200"
                                            }`}>
                                            {user.rol === "admin" ? "Admin" : "Usuario"}
                                        </span>
                                    </div>

                                    {/* Fecha de registro */}
                                    <p className="text-xs text-stone-400">
                                        Registrado el{" "}
                                        {new Date(user.createdAt).toLocaleDateString("es-MX", {
                                            day: "2-digit", month: "short", year: "numeric"
                                        })}
                                    </p>

                                    {/* Direcciones */}
                                    {user.address?.length > 0 && (
                                        <p className="text-xs text-stone-400">
                                            {user.address.length} {user.address.length === 1 ? "dirección" : "direcciones"}
                                        </p>
                                    )}
                                </div>

                                {/* Eliminar */}
                                <div className="px-5 pb-5">
                                    <button
                                        onClick={() => setToDelete(user)}
                                        className="w-full py-2 rounded-xl text-xs tracking-wide border
                                            border-red-100 text-red-400 hover:bg-red-50 hover:border-red-300
                                            transition-all duration-200"
                                    >
                                        Eliminar
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
                            <p className="text-sm font-medium text-stone-600">Sin usuarios</p>
                            <p className="text-xs text-stone-400 mt-1">
                                {query ? `No hay resultados para "${query}"` : "Aún no hay usuarios registrados"}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default AdminUsers;