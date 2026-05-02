import { createContext, useContext, useEffect, useState } from "react";
import { loginUser, registerUser } from "../services/authServices.js";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [authError, setAuthError] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch {
                localStorage.removeItem("user");
            }
        }
        setLoading(false);
    }, []);

    const persistUser = (userData) => {
        const { password: _p, ...safeUser } = userData;
        setUser(safeUser);
        localStorage.setItem("user", JSON.stringify(safeUser));
        return safeUser;
    };

    const register = async (data) => {
        try {
            setAuthError(null);
            const response = await registerUser(data);

            // Extract user from { mensaje, user } envelope
            const userData = response.user ?? response;

            return persistUser(userData);
        } catch (error) {
            setAuthError(error.message);
            throw error;
        }
    };

    const login = async (email, password) => {
        try {
            setAuthError(null);
            const response = await loginUser(email, password);

            const userData = response.user ?? response;

            return persistUser(userData);
        } catch (error) {
            setAuthError(error.message);
            throw error;
        }
    };

    const logout = () => {
        setUser(null);
        setAuthError(null);
        localStorage.removeItem("user");
    };

    return (
        <AuthContext.Provider
            value={{ user, loading, authError, register, login, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);