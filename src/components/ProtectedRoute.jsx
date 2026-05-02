import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const AdminRoute = () => {
    const { user, loading } = useAuth();

    if (loading) return <p>Cargando...</p>;

    if (!user) return <Navigate to="/auth" />;

    if (user.rol !== "admin") return <Navigate to="/" />;

    return <Outlet />;
};

export default AdminRoute;