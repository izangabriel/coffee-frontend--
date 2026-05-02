import API from "./api";

export const registerUser = async (userData) => {
    const res = await fetch(`${API}/users`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || data.Error || "Error al registrar usuario");
    }

    return data;
};

export const loginUser = async (email, password) => {
    const res = await fetch(`${API}/users/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || data.Error || "Error al iniciar sesión");
    }

    return data;
};