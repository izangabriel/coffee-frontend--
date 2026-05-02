import { useState, useId } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import InputField from "./admin/CreateAdmin/InputField";
import FieldError from "./admin/CreateAdmin/FieldError";
import StatusBanner from "./admin/CreateAdmin/StatusBanner";

const CreateAdmin = () => {
    const navigate = useNavigate();
    const nameId = useId();
    const emailId = useId();
    const passwordId = useId();

    const [fields, setFields] = useState({ name: "", email: "", password: "" });
    const [fieldErrors, setFieldErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ type: null, message: "" });

    const validate = ({ name, email, password }) => {
        const errors = {};

        if (!name.trim()) errors.name = "El nombre es requerido.";
        else if (name.trim().length < 2) errors.name = "Mínimo 2 caracteres.";

        if (!email.trim()) errors.email = "El email es requerido.";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
            errors.email = "Ingresa un email válido.";

        if (!password) errors.password = "La contraseña es requerida.";
        else if (password.length < 6) errors.password = "Mínimo 6 caracteres.";
        else if (!/[A-Z]/.test(password))
            errors.password = "Debe contener al menos una mayúscula.";

        return errors;
    };

    const getPasswordStrength = (password) => {
        if (!password) return null;
        let score = 0;
        if (password.length >= 6) score++;
        if (password.length >= 10) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        if (score <= 1) return { label: "Muy débil", color: "bg-red-400", width: "w-1/5" };
        if (score === 2) return { label: "Débil", color: "bg-orange-400", width: "w-2/5" };
        if (score === 3) return { label: "Regular", color: "bg-yellow-400", width: "w-3/5" };
        if (score === 4) return { label: "Fuerte", color: "bg-lime-500", width: "w-4/5" };
        return { label: "Muy fuerte", color: "bg-green-500", width: "w-full" };
    };

    const strength = getPasswordStrength(fields.password);

    const handleChange = (field) => (e) => {
        const value = e.target.value;
        setFields((prev) => ({ ...prev, [field]: value }));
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
        setStatus({ type: null, message: "" });

        setTouched({ name: true, email: true, password: true });
        const errors = validate(fields);
        setFieldErrors(errors);
        if (Object.keys(errors).length > 0) return;

        setLoading(true);
        try {
            const res = await fetch(`${API}/users`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: fields.name.trim(),
                    email: fields.email.trim(),
                    password: fields.password,
                    rol: "admin",
                }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Error al crear el administrador");

            setStatus({
                type: "success",
                message: `Administrador "${fields.name}" creado correctamente.`,
            });
            setFields({ name: "", email: "", password: "" });
            setTouched({});
            setFieldErrors({});

        } catch (err) {
            const msg = err.message.includes("registrado")
                ? "Ya existe una cuenta con ese email."
                : err.message;
            setStatus({ type: "error", message: msg });
        } finally {
            setLoading(false);
        }
    };

    const inputClass = (field) =>
        `w-full border rounded-xl px-4 py-3 text-sm bg-white outline-none
        transition-all duration-200 placeholder:text-stone-300
        ${fieldErrors[field]
            ? "border-red-300 focus:border-red-400 focus:ring-2 focus:ring-red-100"
            : "border-stone-200 focus:border-stone-900 focus:ring-2 focus:ring-stone-100"
        }`;

    return (
        <div className="min-h-screen bg-stone-50 flex items-start justify-center px-6 py-12">
            <section className="w-full max-w-md">

                {/* Header */}
                <div className="mb-8">
                    <button
                        onClick={() => navigate(-1)}
                        className="inline-flex items-center gap-2 text-sm text-stone-400
                            hover:text-stone-700 transition-colors group mb-6"
                    >
                        <svg className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform"
                            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                        Volver
                    </button>

                    <p className="text-[11px] uppercase tracking-[0.35em] text-stone-400 mb-2">
                        Panel admin
                    </p>
                    <h1 className="text-2xl font-light text-stone-900 tracking-tight">
                        Crear administrador
                    </h1>
                    <p className="text-sm text-stone-400 mt-1">
                        El nuevo usuario tendrá acceso completo al panel de administración.
                    </p>
                </div>

                {/* Status banner */}
                <div className="mb-6">
                    <StatusBanner
                        type={status.type}
                        message={status.message}
                        onDismiss={() => setStatus({ type: null, message: "" })}
                    />
                </div>

                {/* Card */}
                <div className="bg-white rounded-3xl border border-stone-100 shadow-sm px-8 py-10">

                    {/* Admin badge */}
                    <div className="flex items-center gap-3 mb-8 p-4 bg-stone-50 rounded-2xl border border-stone-100">
                        <div className="w-9 h-9 rounded-full bg-stone-900 flex items-center justify-center shrink-0">
                            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-xs font-medium text-stone-700">Rol: Administrador</p>
                            <p className="text-xs text-stone-400 mt-0.5">Acceso total al panel de control</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">

                        {/* Name */}
                        <InputField label="Nombre completo" error={fieldErrors.name}>
                            <input
                                id={nameId}
                                type="text"
                                value={fields.name}
                                onChange={handleChange("name")}
                                onBlur={handleBlur("name")}
                                autoComplete="name"
                                placeholder="Ej. Eduardo García"
                                className={inputClass("name")}
                            />
                        </InputField>

                        {/* Email */}
                        <InputField label="Email" error={fieldErrors.email}>
                            <input
                                id={emailId}
                                type="email"
                                value={fields.email}
                                onChange={handleChange("email")}
                                onBlur={handleBlur("email")}
                                autoComplete="email"
                                placeholder="admin@cafeimperium.mx"
                                className={inputClass("email")}
                            />
                        </InputField>

                        {/* Password */}
                        <div className="flex flex-col gap-1">
                            <label
                                htmlFor={passwordId}
                                className="text-xs uppercase tracking-widest text-stone-400 pl-1"
                            >
                                Contraseña
                            </label>
                            <div className="relative">
                                <input
                                    id={passwordId}
                                    type={showPassword ? "text" : "password"}
                                    value={fields.password}
                                    onChange={handleChange("password")}
                                    onBlur={handleBlur("password")}
                                    autoComplete="new-password"
                                    placeholder="Mínimo 6 caracteres"
                                    className={`${inputClass("password")} pr-11`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((v) => !v)}
                                    aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 transition"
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

                            {/* Strength bar */}
                            {fields.password && strength && (
                                <div className="mt-2 px-1">
                                    <div className="h-1 w-full bg-stone-100 rounded-full overflow-hidden">
                                        <div className={`h-full rounded-full transition-all duration-500 ${strength.color} ${strength.width}`} />
                                    </div>
                                    <p className="text-[11px] text-stone-400 mt-1">{strength.label}</p>
                                </div>
                            )}
                            <FieldError message={fieldErrors.password} />
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="mt-2 py-3.5 rounded-xl text-sm tracking-widest uppercase
                                transition-all duration-200 active:scale-[0.98]
                                disabled:opacity-60 disabled:cursor-not-allowed
                                bg-stone-900 text-white hover:bg-stone-700"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                                    </svg>
                                    Creando administrador...
                                </span>
                            ) : (
                                "Crear administrador"
                            )}
                        </button>

                    </form>
                </div>
            </section>
        </div>
    );
};

export default CreateAdmin;