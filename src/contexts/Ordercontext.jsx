import { createContext, useContext, useState, useCallback } from "react";
import { useAuth } from "./AuthContext";
import { getUserOrders, getOrderById } from "../services/orderService.js";

const OrderContext = createContext();

export const useOrders = () => useContext(OrderContext);

export const OrderProvider = ({ children }) => {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchOrders = useCallback(async () => {
        if (!user?._id) return;

        setLoading(true);
        setError(null);

        try {
            const data = await getUserOrders(user._id);
            setOrders(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [user]);

    const fetchOrderById = useCallback(async (orderId) => {
        if (!user?._id) return null;

        try {
            return await getOrderById(user._id, orderId);
        } catch (err) {
            setError(err.message);
            return null;
        }
    }, [user]);

    return (
        <OrderContext.Provider
            value={{
                orders,
                loading,
                error,
                fetchOrders,
                fetchOrderById
            }}
        >
            {children}
        </OrderContext.Provider>
    );
};