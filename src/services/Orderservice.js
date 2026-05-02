import API from "./api";

const ORDERS = `${API}/orders`;

export const createPaymentIntent = async (userId) => {
    const res = await fetch(`${ORDERS}/create-payment-intent`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "user-id": userId
        }
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Error al crear el intento de pago");
    return data;
};

export const confirmOrder = async (userId, paymentIntentId, shippingAddress) => {
    const res = await fetch(`${ORDERS}/confirm`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "user-id": userId
        },
        body: JSON.stringify({ paymentIntentId, shippingAddress })
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Error al confirmar la orden");
    return data;
};

export const getUserOrders = async (userId) => {
    const res = await fetch(ORDERS, {
        headers: { "user-id": userId }
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Error al obtener órdenes");
    return data;
};

export const getOrderById = async (userId, orderId) => {
    const res = await fetch(`${ORDERS}/${orderId}`, {
        headers: { "user-id": userId }
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Error al obtener la orden");
    return data;
};