import { Link, NavLink } from "react-router-dom";
import { NAV_ITEMS, getAvatarColor } from "./adminLayoutConfig";

const SidebarContent = ({ user, onLogout, onClose }) => (
    <div className="flex flex-col h-full">

        <div className="px-6 py-6 border-b border-stone-800">
            <Link
                to="/"
                onClick={onClose}
                className="text-xs uppercase tracking-[0.35em] text-stone-400 hover:text-white transition-colors"
            >
                CAFÉ IMPERIUM
            </Link>
            <p className="text-[10px] text-stone-600 mt-1 uppercase tracking-widest">
                Panel admin
            </p>
        </div>

        <nav className="flex-1 px-4 py-6 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
                <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={onClose}
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all duration-150
                        ${isActive
                            ? "bg-white/10 text-white"
                            : "text-stone-400 hover:bg-white/5 hover:text-white"
                        }`
                    }
                >
                    {item.icon}
                    {item.label}
                </NavLink>
            ))}
        </nav>

        <div className="px-4 py-5 border-t border-stone-800">
            <div className="flex items-center gap-3 mb-4">
                <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                    style={{ backgroundColor: getAvatarColor(user?.name) }}
                >
                    {user?.name?.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                    <p className="text-sm text-white font-medium truncate">{user?.name}</p>
                    <p className="text-xs text-stone-500 truncate">{user?.email}</p>
                </div>
            </div>

            <button
                onClick={onLogout}
                className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm
                    text-stone-400 hover:bg-white/5 hover:text-white transition-all duration-150"
            >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round"
                        d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
                </svg>
                Cerrar sesión
            </button>
        </div>
    </div>
);

export default SidebarContent;