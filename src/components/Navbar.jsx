import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useState, useEffect, useCallback } from "react";
import Search from "./Search";
import Cart from "./Cart";
import NavLinks from "./NavLinks";
import UserAvatar from "./UserAvatar";
import HamburgerIcon from "./HamburgerIcon";

const Navbar = () => {
    const { user, logout } = useAuth();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [cartOpen, setCartOpen] = useState(false);

    const displayName = user?.name || "Cuenta";

    useEffect(() => {
        if (!cartOpen) return;

        const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
        document.body.style.overflow = "hidden";
        document.body.style.paddingRight = `${scrollbarWidth}px`;

        return () => {
            document.body.style.overflow = "";
            document.body.style.paddingRight = "";
        };
    }, [cartOpen]);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) setMobileOpen(false);
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const openCart = useCallback(() => {
        setCartOpen(true);
        setMobileOpen(false);
    }, []);

    const closeCart = useCallback(() => setCartOpen(false), []);
    const toggleMobile = useCallback(() => setMobileOpen((prev) => !prev), []);

    return (
        <>
            <nav
                role="navigation"
                aria-label="Navegación principal"
                className="w-full bg-white/70 backdrop-blur-md border-b border-gray-200 fixed top-0 left-0 z-50"
            >
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                    <Link to="/" aria-label="Café Imperium — Inicio">
                        <h1 className="text-lg tracking-[0.2em] font-light select-none">
                            CAFÉ IMPERIUM
                        </h1>
                    </Link>

                    <div className="hidden md:flex items-center gap-10 text-sm tracking-wide">
                        <NavLinks />
                    </div>

                    <div className="hidden md:flex items-center gap-4">
                        <Search />

                        <button
                            className="text-left text-gray-700 hover:text-black transition-colors flex items-center gap-2 cursor-pointer"
                            onClick={openCart}
                        >
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                            </svg>
                        </button>

                        <div className="h-5 w-px bg-gray-200" aria-hidden="true" />

                        <UserAvatar name={displayName} />

                        <div>
                            {
                                user ? (
                                    <button
                                        onClick={logout}
                                        className="text-sm border border-gray-300 px-4 py-1.5 rounded-full hover:bg-black hover:text-white hover:border-black transition-colors duration-200"
                                    >
                                        Salir
                                    </button>
                                ) : (
                                    <Link
                                        to="/auth"
                                        className="text-sm border border-gray-300 px-4 py-1.5 rounded-full hover:bg-black hover:text-white hover:border-black transition-colors duration-200"
                                    >
                                        Entrar
                                    </Link>
                                )
                            }
                        </div>
                    </div>

                    {/* Mobile hamburger */}
                    <button
                        onClick={toggleMobile}
                        aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
                        aria-expanded={mobileOpen}
                        className="md:hidden p-1"
                    >
                        <HamburgerIcon open={mobileOpen} />
                    </button>
                </div>

                <div
                    className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
                >
                    <div className="px-6 pb-6 pt-2 flex flex-col gap-5 text-sm bg-white border-t border-gray-100">
                        <NavLinks onClick={() => setMobileOpen(false)} />

                        <div className="border-t border-gray-100 pt-4 flex flex-col gap-3">
                            <button
                                className="text-left text-gray-700 hover:text-black transition-colors flex items-center gap-2 cursor-pointer"
                                onClick={openCart}
                            >
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                    <path strokeLinecap="round" strokeLinejoin="round"
                                        d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                                </svg>
                            </button>

                            <div className="flex items-center gap-3">
                                <UserAvatar name={displayName} />
                                <span className="text-gray-700 text-sm">{displayName}</span>
                            </div>

                            <div>
                                {
                                    user ? (
                                        <button
                                            onClick={logout}
                                            className="text-sm border border-gray-300 px-4 py-1.5 rounded-full hover:bg-black hover:text-white hover:border-black transition-colors duration-200"
                                        >
                                            Salir
                                        </button>
                                    ) : (
                                        <Link
                                            to="/auth"
                                            className="text-sm border border-gray-300 px-4 py-1.5 rounded-full hover:bg-black hover:text-white hover:border-black transition-colors duration-200"
                                        >
                                            Entrar
                                        </Link>
                                    )
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* ── Cart overlay ── */}
            <div
                role="presentation"
                onClick={closeCart}
                className={`fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-opacity duration-300 ${cartOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
                    }`}
            />

            <aside
                aria-label="Carrito de compras"
                aria-hidden={!cartOpen}
                className={`fixed top-0 right-0 h-full w-[400px] max-w-full bg-white z-50 border-l border-gray-200 shadow-2xl transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${cartOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <button
                    onClick={closeCart}
                    aria-label="Cerrar carrito"
                    className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors text-lg leading-none"
                >
                    ✕
                </button>
                <Cart />
            </aside>
        </>
    );
};

export default Navbar;