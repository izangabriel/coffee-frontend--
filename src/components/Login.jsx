import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useState, useId } from "react";
import FieldError from "./login/FieldError";
import InputField from "./login/InputField";

const Login = () => {
    const validate = ({ email, password }) => {
        const errors = {};
        if (!email) {
            errors.email = "El email es requerido.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            errors.email = "Ingresa un email válido.";
        }
        if (!password) {
            errors.password = "La contraseña es requerida.";
        } else if (password.length < 6) {
            errors.password = "Mínimo 6 caracteres.";
        }
        return errors;
    };

    const { login, user } = useAuth();
    const emailId = useId();
    const passwordId = useId();

    const [fields, setFields] = useState({ email: "", password: "" });
    const [fieldErrors, setFieldErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [globalError, setGlobalError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    if (user) {
        return user.rol === "admin" ? <Navigate to="/admin" /> : <Navigate to="/" />;
    }

    const handleChange = (field) => (e) => {
        const value = e.target.value;
        setFields((prev) => ({ ...prev, [field]: value }));

        // Live validation once a field has been touched
        if (touched[field]) {
            const errors = validate({ ...fields, [field]: value });
            setFieldErrors((prev) => ({ ...prev, [field]: errors[field] }));
        }
    };

    const handleBlur = (field) => () => {
        setTouched((prev) => ({ ...prev, [field]: true }));
        const errors = validate(fields);
        setFieldErrors((prev) => ({ ...prev, [field]: errors[field] }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setGlobalError("");

        // Mark all fields as touched and validate
        setTouched({ email: true, password: true });
        const errors = validate(fields);
        setFieldErrors(errors);
        if (Object.keys(errors).length > 0) return;

        setLoading(true);
        try {
            await login(fields.email, fields.password);
        } catch (err) {
            const msg = err?.response?.status === 401
                ? "Email o contraseña incorrectos."
                : "Ocurrió un error. Intenta de nuevo.";
            setGlobalError(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#fafaf9] px-6">

            {/* Decorative background blobs */}
            <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
                <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-amber-100/40 blur-3xl" />
                <div className="absolute -bottom-32 -right-32 w-[400px] h-[400px] rounded-full bg-stone-200/50 blur-3xl" />
            </div>

            <div className="relative w-full max-w-md">

                {/* Card */}
                <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-100/80 px-10 py-12">

                    {/* Header */}
                    <div className="mb-10 text-center">
                        <Link to="/" className="inline-block mb-6">
                            <span className="text-xs tracking-[0.35em] uppercase text-gray-400 hover:text-gray-700 transition">
                                CAFÉ IMPERIUM
                            </span>
                        </Link>
                        <h1 className="text-2xl font-light tracking-wide text-gray-900">
                            Bienvenido de vuelta
                        </h1>
                        <p className="text-sm text-gray-400 mt-1">
                            Ingresa con tu cuenta para continuar
                        </p>
                    </div>

                    {/* Global error */}
                    {globalError && (
                        <div
                            role="alert"
                            className="mb-6 flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3"
                        >
                            <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                            </svg>
                            {globalError}
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                        <InputField
                            id={emailId}
                            label="Email"
                            type="email"
                            value={fields.email}
                            onChange={handleChange("email")}
                            onBlur={handleBlur("email")}
                            error={fieldErrors.email}
                            autoComplete="email"
                        />

                        {/* Password with show/hide toggle */}
                        <div className="flex flex-col gap-1">
                            <label htmlFor={passwordId} className="text-xs tracking-widest uppercase text-gray-400 pl-1">
                                Contraseña
                            </label>
                            <div className="relative">
                                <input
                                    id={passwordId}
                                    type={showPassword ? "text" : "password"}
                                    value={fields.password}
                                    onChange={handleChange("password")}
                                    onBlur={handleBlur("password")}
                                    autoComplete="current-password"
                                    className={`
                                        w-full border rounded-xl px-4 py-3 pr-11 text-sm bg-white outline-none
                                        transition-all duration-200 placeholder:text-gray-300
                                        ${fieldErrors.password
                                            ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                                            : "border-gray-200 focus:border-gray-900 focus:ring-2 focus:ring-gray-100"
                                        }
                                    `}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((v) => !v)}
                                    aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition"
                                >
                                    {showPassword ? (
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-5 0-9-4-9-7s4-7 9-7c1.03 0 2.02.15 2.95.43M6.1 6.1l11.8 11.8M9.88 9.88A3 3 0 0014.12 14.12" />
                                        </svg>
                                    ) : (
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-.274.857-.67 1.664-1.166 2.4" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                            <FieldError message={fieldErrors.password} />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="mt-1 relative bg-gray-900 text-white py-3 rounded-xl text-sm tracking-widest uppercase hover:bg-gray-700 active:scale-[0.98] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                                    </svg>
                                    Entrando...
                                </span>
                            ) : (
                                "Entrar"
                            )}
                        </button>
                    </form>

                    {/* Footer */}
                    <p className="mt-8 text-center text-sm text-gray-400">
                        ¿No tienes cuenta?{" "}
                        <Link
                            to="/auth/register"
                            className="text-gray-900 font-medium hover:underline underline-offset-2 transition"
                        >
                            Regístrate
                        </Link>
                    </p>
                </div>

                {/* Bottom note */}
                <p className="text-center text-xs text-gray-300 mt-6 tracking-wide">
                    © {new Date().getFullYear()} Café Imperium. Todos los derechos reservados.
                </p>
            </div>
        </div>
    );
};

export default Login;