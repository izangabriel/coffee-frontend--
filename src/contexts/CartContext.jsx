import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { useAuth } from "./AuthContext";
import API from "../services/api";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const { user } = useAuth();
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(false);
    const [initialized, setInitialized] = useState(false);

    const BASE_URL = `${API}/carts`;

    const request = useCallback(async (url, options = {}) => {
        try {
            const res = await fetch(url, options);

            let data = null;
            try {
                data = await res.json();
            } catch {
                data = null;
            }

            if (!res.ok) {
                console.error("Backend error:", data);
                throw new Error(data?.message || "Error en la petición");
            }

            return data;

        } catch (error) {
            console.error("Fetch error:", error.message);
            return null;
        }
    }, []);

    const getCart = useCallback(async () => {
        if (!user || !user._id) return;

        setLoading(true);

        const data = await request(BASE_URL, {
            headers: {
                "Content-Type": "application/json",
                "user-id": user._id,
            },
        });

        if (data) setCart(data);

        setLoading(false);
    }, [user, request]);

    const addToCart = useCallback(async (productId, quantity = 1) => {
        if (!user || !user._id) return;

        const data = await request(`${BASE_URL}/add`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "user-id": user._id,
            },
            body: JSON.stringify({ productId, quantity }),
        });

        if (data) setCart(data);
    }, [user, request]);

    const removeFromCart = useCallback(async (productId) => {
        if (!user || !user._id) return;

        const data = await request(`${BASE_URL}/${productId}`, {
            method: "DELETE",
            headers: {
                "user-id": user._id,
            },
        });

        if (data) setCart(data);
    }, [user, request]);

    const updateQuantity = useCallback(async (productId, quantity) => {
        if (!user || !user._id) return;

        const data = await request(`${BASE_URL}/update/${productId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "user-id": user._id,
            },
            body: JSON.stringify({ quantity }),
        });

        if (data) setCart(data);
    }, [user, request]);

    const clearCart = useCallback(async () => {
        if (!user || !user._id) return;

        await request(`${BASE_URL}/clear`, {
            method: "DELETE",
            headers: {
                "user-id": user._id,
            },
        });

        setCart({ items: [] });
    }, [user, request]);

    useEffect(() => {
        if (!user || !user._id) {
            setCart(null);
            setInitialized(false);
            return;
        }

        if (initialized) return;

        getCart();
        setInitialized(true);

    }, [user, getCart]);

    return (
        <CartContext.Provider
            value={{
                cart,
                loading,
                getCart,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};