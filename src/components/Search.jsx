import { useEffect, useMemo, useRef, useState, useCallback, useId } from "react";
import { useProducts } from "../contexts/ProductContext";
import { useNavigate } from "react-router-dom";

const Search = () => {
    const MAX_RESULTS = 5;
    const MIN_QUERY_LENGTH = 2;
    const { products } = useProducts();
    const navigate = useNavigate();
    const listboxId = useId();

    const [query, setQuery] = useState("");
    const [activeIndex, setActiveIndex] = useState(-1);
    const [isOpen, setIsOpen] = useState(false);

    const containerRef = useRef(null);
    const inputRef = useRef(null);
    const itemRefs = useRef([]);

    // ─── Filtered results ─────────────────────────────────────────────────────

    const results = useMemo(() => {
        if (query.trim().length < MIN_QUERY_LENGTH) return [];
        const q = query.toLowerCase();
        return products
            .filter((p) => p.name.toLowerCase().includes(q))
            .slice(0, MAX_RESULTS);
    }, [query, products]);

    const showDropdown = isOpen && query.trim().length >= MIN_QUERY_LENGTH;
    const hasResults = results.length > 0;

    // ─── Click outside ────────────────────────────────────────────────────────

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                setIsOpen(false);
                setActiveIndex(-1);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // ─── Scroll active item into view ─────────────────────────────────────────

    useEffect(() => {
        if (activeIndex >= 0 && itemRefs.current[activeIndex]) {
            itemRefs.current[activeIndex].scrollIntoView({ block: "nearest" });
        }
    }, [activeIndex]);

    // ─── Handlers ─────────────────────────────────────────────────────────────

    const handleChange = (e) => {
        setQuery(e.target.value);
        setActiveIndex(-1);
        setIsOpen(true);
    };

    const handleSelect = useCallback((product) => {
        setQuery("");
        setIsOpen(false);
        setActiveIndex(-1);
        navigate(`/products/${product._id}`);
    }, [navigate]);

    const handleKeyDown = (e) => {
        if (!showDropdown) return;

        switch (e.key) {
            case "ArrowDown":
                e.preventDefault();
                setActiveIndex((prev) =>
                    hasResults ? Math.min(prev + 1, results.length - 1) : -1
                );
                break;
            case "ArrowUp":
                e.preventDefault();
                setActiveIndex((prev) => Math.max(prev - 1, -1));
                break;
            case "Enter":
                e.preventDefault();
                if (activeIndex >= 0 && results[activeIndex]) {
                    handleSelect(results[activeIndex]);
                }
                break;
            case "Escape":
                setIsOpen(false);
                setActiveIndex(-1);
                inputRef.current?.blur();
                break;
            default:
                break;
        }
    };

    const handleFocus = () => {
        if (query.trim().length >= MIN_QUERY_LENGTH) setIsOpen(true);
    };

    // ─── Highlight matching text ──────────────────────────────────────────────

    const highlightMatch = (text, q) => {
        const index = text.toLowerCase().indexOf(q.toLowerCase());
        if (index === -1 || !q) return <span>{text}</span>;
        return (
            <>
                {text.slice(0, index)}
                <mark className="bg-amber-100 text-gray-900 font-medium rounded-sm not-italic">
                    {text.slice(index, index + q.length)}
                </mark>
                {text.slice(index + q.length)}
            </>
        );
    };

    // ─── Render ───────────────────────────────────────────────────────────────

    return (
        <div ref={containerRef} className="relative w-64">

            {/* Input */}
            <div className="relative flex items-center">
                <svg
                    aria-hidden="true"
                    className="absolute left-3 w-4 h-4 text-gray-400 pointer-events-none"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                </svg>

                <input
                    ref={inputRef}
                    type="search"
                    role="combobox"
                    aria-label="Buscar productos"
                    aria-expanded={showDropdown}
                    aria-controls={listboxId}
                    aria-activedescendant={
                        activeIndex >= 0 ? `search-item-${activeIndex}` : undefined
                    }
                    aria-autocomplete="list"
                    autoComplete="off"
                    spellCheck={false}
                    placeholder="Buscar producto..."
                    value={query}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    onFocus={handleFocus}
                    className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-white outline-none
                        transition-all duration-200
                        focus:border-gray-900 focus:ring-2 focus:ring-gray-100
                        placeholder:text-gray-300"
                />

                {/* Clear button */}
                {query && (
                    <button
                        type="button"
                        aria-label="Limpiar búsqueda"
                        onClick={() => {
                            setQuery("");
                            setIsOpen(false);
                            setActiveIndex(-1);
                            inputRef.current?.focus();
                        }}
                        className="absolute right-3 text-gray-300 hover:text-gray-600 transition"
                    >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                )}
            </div>

            {/* Dropdown */}
            {showDropdown && (
                <div
                    id={listboxId}
                    role="listbox"
                    aria-label="Resultados de búsqueda"
                    className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-100 rounded-2xl shadow-xl shadow-gray-100/80 overflow-hidden z-50"
                >
                    {hasResults ? (
                        <ul className="max-h-72 overflow-y-auto py-1.5">
                            {results.map((product, index) => (
                                <li
                                    key={product._id}
                                    id={`search-item-${index}`}
                                    ref={(el) => (itemRefs.current[index] = el)}
                                    role="option"
                                    aria-selected={activeIndex === index}
                                    onClick={() => handleSelect(product)}
                                    onMouseEnter={() => setActiveIndex(index)}
                                    className={`flex items-center gap-3 px-4 py-2.5 cursor-pointer transition-colors duration-150 ${activeIndex === index
                                        ? "bg-gray-50"
                                        : "hover:bg-gray-50"
                                        }`}
                                >
                                    <img
                                        src={product.images?.[0]?.url || "/placeholder.png"}
                                        alt=""
                                        loading="lazy"
                                        className="w-10 h-10 object-cover rounded-lg shrink-0 bg-gray-100"
                                    />
                                    <div className="flex flex-col min-w-0">
                                        <span className="text-sm text-gray-800 truncate">
                                            {highlightMatch(product.name, query)}
                                        </span>
                                        {product.price && (
                                            <span className="text-xs text-gray-400 mt-0.5">
                                                ${product.price.toLocaleString("es-MX")}
                                            </span>
                                        )}
                                    </div>

                                    {/* Arrow hint on active */}
                                    {activeIndex === index && (
                                        <svg
                                            aria-hidden="true"
                                            className="w-3.5 h-3.5 text-gray-400 ml-auto shrink-0"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            strokeWidth={2}
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                        </svg>
                                    )}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        /* No results */
                        <div className="px-4 py-6 text-center">
                            <svg
                                aria-hidden="true"
                                className="w-8 h-8 text-gray-200 mx-auto mb-2"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={1.5}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                            </svg>
                            <p className="text-sm text-gray-400">
                                Sin resultados para{" "}
                                <span className="text-gray-600 font-medium">"{query}"</span>
                            </p>
                        </div>
                    )}

                    {/* Footer hint */}
                    {hasResults && (
                        <div className="px-4 py-2 border-t border-gray-50 flex items-center gap-3 text-[10px] text-gray-300">
                            <span>↑↓ navegar</span>
                            <span>↵ seleccionar</span>
                            <span>Esc cerrar</span>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Search;