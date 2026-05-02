import React from 'react'
import { NavLink } from 'react-router-dom'

const NavLinks = ({ onClick }) => {
    return (
        <>
            <NavLink
                to="/"
                end
                onClick={onClick}
                className={({ isActive }) =>
                    `hover:text-gray-500 transition ${isActive ? "text-black font-medium" : "text-gray-700"}`
                }
            >
                Inicio
            </NavLink>
            <NavLink
                to="/contactUs"
                onClick={onClick}
                className={({ isActive }) =>
                    `hover:text-gray-500 transition ${isActive ? "text-black font-medium" : "text-gray-700"}`
                }
            >
                Contactanos
            </NavLink>
            <NavLink
                to="/products"
                onClick={onClick}
                className={({ isActive }) =>
                    `hover:text-gray-500 transition ${isActive ? "text-black font-medium" : "text-gray-700"}`
                }
            >
                Productos
            </NavLink>
            <NavLink
                to="/about"
                onClick={onClick}
                className={({ isActive }) =>
                    `hover:text-gray-500 transition ${isActive ? "text-black font-medium" : "text-gray-700"}`
                }
            >
                Nosotros
            </NavLink>
        </>
    )
}

export default NavLinks