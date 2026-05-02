import { useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { getAvatarColor } from "../components/AdminLayout/adminLayoutConfig.jsx";
import SidebarContent from "../components/AdminLayout/SidebarContent.jsx";

const AdminLayout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <div className="min-h-screen flex bg-stone-100">

            {/* ── Desktop sidebar ── */}
            <aside className="hidden md:flex w-60 bg-stone-900 flex-col fixed top-0 left-0 h-full z-30">
                <SidebarContent
                    user={user}
                    onLogout={handleLogout}
                    onClose={() => { }}
                />
            </aside>

            {/* ── Mobile sidebar overlay ── */}
            {mobileOpen && (
                <>
                    <div
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
                        onClick={() => setMobileOpen(false)}
                    />
                    <aside className="fixed top-0 left-0 h-full w-60 bg-stone-900 z-50 md:hidden">
                        <SidebarContent
                            user={user}
                            onLogout={handleLogout}
                            onClose={() => setMobileOpen(false)}
                        />
                    </aside>
                </>
            )}

            {/* ── Main area ── */}
            <div className="flex-1 md:ml-60 flex flex-col min-h-screen">

                {/* Top bar */}
                <header className="bg-white border-b border-stone-200 px-6 py-4
                    flex items-center justify-between sticky top-0 z-20 shadow-sm">

                    <button
                        onClick={() => setMobileOpen(true)}
                        className="md:hidden p-1 text-stone-500 hover:text-stone-900 transition"
                        aria-label="Abrir menú"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>

                    <div className="hidden md:block">
                        <p className="text-sm font-medium text-stone-800">
                            Panel de administración
                        </p>
                    </div>

                    <div className="flex items-center gap-3 ml-auto">
                        <Link
                            to="/"
                            className="text-xs text-stone-400 hover:text-stone-700 transition-colors
                                flex items-center gap-1.5"
                        >
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                            </svg>
                            Ver tienda
                        </Link>

                        <div className="h-4 w-px bg-stone-200" />

                        <div className="flex items-center gap-2">
                            <div
                                className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
                                style={{ backgroundColor: getAvatarColor(user?.name) }}
                            >
                                {user?.name?.charAt(0).toUpperCase()}
                            </div>
                            <span className="text-sm text-stone-600 hidden sm:block">
                                {user?.name}
                            </span>
                        </div>
                    </div>
                </header>

                {/* Page content */}
                <main className="flex-1 p-6 md:p-8">
                    <Outlet />
                </main>

            </div>
        </div>
    );
};

export default AdminLayout;