import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import FieldError from "./admin/CreateAdmin/FieldError";
import InputField from "./admin/CreateAdmin/InputField";
import StatusBanner from "./admin/CreateAdmin/StatusBanner";
import LoadingSkeleton from "./admin/EditProduct/LoadingSkeleton";

const EditProduct = () => {
    const CATEGORIES = [
        { value: "grano", label: "Grano" },
        { value: "molido", label: "Molido" },
        { value: "capsulas", label: "Cápsulas" },
        { value: "accesorios", label: "Accesorios" },
    ];

    const validate = ({ name, description, price, stock, category }) => {
        const errors = {};
        if (!name.trim()) errors.name = "El nombre es requerido.";
        else if (name.trim().length < 3) errors.name = "Mínimo 3 caracteres.";

        if (!description.trim()) errors.description = "La descripción es requerida.";
        else if (description.trim().length < 10) errors.description = "Mínimo 10 caracteres.";

        if (!price && price !== 0) errors.price = "El precio es requerido.";
        else if (Number(price) <= 0) errors.price = "El precio debe ser mayor a 0.";

        if (!stock && stock !== 0) errors.stock = "El stock es requerido.";
        else if (Number(stock) < 0) errors.stock = "El stock no puede ser negativo.";

        if (!category) errors.category = "Selecciona una categoría.";

        return errors;
    };

    const { id } = useParams();
    const navigate = useNavigate();

    const [fields, setFields] = useState({
        name: "", description: "", price: "", stock: "", category: "",
    });
    const [fieldErrors, setFieldErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");
    const [isNewImage, setIsNewImage] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [status, setStatus] = useState({ type: null, message: "" });

    // Fetch product on mount
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(`${API}/products/${id}`);
                if (!res.ok) throw new Error("Producto no encontrado");
                const data = await res.json();

                setFields({
                    name: data.name ?? "",
                    description: data.description ?? "",
                    price: data.price ?? "",
                    stock: data.stock ?? "",
                    category: data.category ?? "",
                });
                setPreview(data.images?.[0]?.url ?? "");
            } catch (err) {
                setStatus({ type: "error", message: err.message });
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    // Revoke blob URLs on unmount
    useEffect(() => {
        return () => {
            if (isNewImage && preview) URL.revokeObjectURL(preview);
        };
    }, [preview, isNewImage]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFields((prev) => ({ ...prev, [name]: value }));
        if (touched[name]) {
            const errors = validate({ ...fields, [name]: value });
            setFieldErrors((prev) => ({ ...prev, [name]: errors[name] }));
        }
    };

    const handleBlur = (e) => {
        const { name } = e.target;
        setTouched((prev) => ({ ...prev, [name]: true }));
        const errors = validate(fields);
        setFieldErrors((prev) => ({ ...prev, [name]: errors[name] }));
    };

    const handleImage = useCallback((e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (isNewImage && preview) URL.revokeObjectURL(preview);
        setImage(file);
        setPreview(URL.createObjectURL(file));
        setIsNewImage(true);
    }, [preview, isNewImage]);

    const clearImage = () => {
        if (isNewImage && preview) URL.revokeObjectURL(preview);
        setImage(null);
        setPreview("");
        setIsNewImage(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ type: null, message: "" });

        setTouched({ name: true, description: true, price: true, stock: true, category: true });
        const errors = validate(fields);
        setFieldErrors(errors);
        if (Object.keys(errors).length > 0) return;

        setSaving(true);
        try {
            const formData = new FormData();
            formData.append("name", fields.name.trim());
            formData.append("description", fields.description.trim());
            formData.append("price", Number(fields.price));
            formData.append("stock", Number(fields.stock));
            formData.append("category", fields.category);
            if (image) formData.append("image", image);

            const res = await fetch(`${API}/products/${id}`, {
                method: "PUT",
                body: formData,
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Error al actualizar el producto");

            setStatus({ type: "success", message: "Producto actualizado correctamente." });

            // Brief delay so user sees success, then navigate back
            setTimeout(() => navigate("/admin"), 1200);

        } catch (err) {
            setStatus({ type: "error", message: err.message });
        } finally {
            setSaving(false);
        }
    };

    const inputClass = (field) =>
        `w-full border rounded-xl px-4 py-3 text-sm bg-white outline-none
        transition-all duration-200 placeholder:text-stone-300
        ${fieldErrors[field]
            ? "border-red-300 focus:border-red-400 focus:ring-2 focus:ring-red-100"
            : "border-stone-200 focus:border-stone-900 focus:ring-2 focus:ring-stone-100"
        }`;

    if (loading) return <LoadingSkeleton />;

    return (
        <div className="min-h-screen bg-stone-50 flex items-start justify-center px-6 py-12">
            <section className="w-full max-w-2xl">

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
                        Editar producto
                    </h1>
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
                    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">

                        {/* Name */}
                        <InputField label="Nombre del producto" error={fieldErrors.name}>
                            <input
                                type="text"
                                name="name"
                                value={fields.name}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className={inputClass("name")}
                            />
                        </InputField>

                        {/* Description */}
                        <InputField label="Descripción" error={fieldErrors.description}>
                            <textarea
                                name="description"
                                value={fields.description}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                rows={3}
                                className={`${inputClass("description")} resize-none`}
                            />
                        </InputField>

                        {/* Price + Stock */}
                        <div className="grid grid-cols-2 gap-4">
                            <InputField label="Precio (MXN)" error={fieldErrors.price}>
                                <input
                                    type="number"
                                    name="price"
                                    value={fields.price}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    min="0"
                                    className={inputClass("price")}
                                />
                            </InputField>

                            <InputField label="Stock disponible" error={fieldErrors.stock}>
                                <input
                                    type="number"
                                    name="stock"
                                    value={fields.stock}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    min="0"
                                    className={inputClass("stock")}
                                />
                            </InputField>
                        </div>

                        {/* Category */}
                        <InputField label="Categoría" error={fieldErrors.category}>
                            <select
                                name="category"
                                value={fields.category}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className={`${inputClass("category")} cursor-pointer`}
                            >
                                <option value="">Selecciona una categoría</option>
                                {CATEGORIES.map((cat) => (
                                    <option key={cat.value} value={cat.value}>
                                        {cat.label}
                                    </option>
                                ))}
                            </select>
                        </InputField>

                        {/* Image */}
                        <InputField label="Imagen del producto">
                            {preview ? (
                                <div className="relative border border-stone-200 rounded-2xl p-4
                                    bg-stone-50 flex items-center gap-4">
                                    <img
                                        src={preview}
                                        alt="Preview"
                                        className="w-20 h-20 object-contain rounded-xl bg-white border border-stone-100"
                                    />
                                    <div className="flex-1 min-w-0">
                                        {isNewImage ? (
                                            <>
                                                <p className="text-sm text-stone-700 font-medium truncate">
                                                    {image?.name}
                                                </p>
                                                <p className="text-xs text-stone-400 mt-0.5">
                                                    {image ? (image.size / 1024).toFixed(0) + " KB" : ""}
                                                </p>
                                            </>
                                        ) : (
                                            <p className="text-sm text-stone-500">Imagen actual</p>
                                        )}
                                    </div>
                                    <button
                                        type="button"
                                        onClick={clearImage}
                                        aria-label="Eliminar imagen"
                                        className="shrink-0 w-8 h-8 rounded-full border border-stone-200
                                            flex items-center justify-center text-stone-400
                                            hover:text-red-400 hover:border-red-200 transition-all"
                                    >
                                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                            ) : (
                                <label className="flex flex-col items-center justify-center gap-2
                                    border-2 border-dashed border-stone-200 rounded-2xl p-8
                                    cursor-pointer hover:border-stone-400 hover:bg-stone-50
                                    transition-all duration-200 text-center">
                                    <svg className="w-8 h-8 text-stone-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round"
                                            d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                                    </svg>
                                    <span className="text-sm text-stone-400">
                                        Haz clic para cambiar la imagen
                                    </span>
                                    <span className="text-xs text-stone-300">PNG, JPG, WEBP</span>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImage}
                                        className="hidden"
                                    />
                                </label>
                            )}
                        </InputField>

                        {/* Actions */}
                        <div className="flex gap-3 mt-2">
                            <button
                                type="button"
                                onClick={() => navigate(-1)}
                                className="flex-1 py-3.5 rounded-xl text-sm tracking-wide border
                                    border-stone-200 text-stone-600 hover:border-stone-400
                                    transition-all duration-200 active:scale-[0.98]"
                            >
                                Cancelar
                            </button>

                            <button
                                type="submit"
                                disabled={saving}
                                className="flex-1 py-3.5 rounded-xl text-sm tracking-widest uppercase
                                    transition-all duration-200 active:scale-[0.98]
                                    disabled:opacity-60 disabled:cursor-not-allowed
                                    bg-stone-900 text-white hover:bg-stone-700"
                            >
                                {saving ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                                        </svg>
                                        Guardando...
                                    </span>
                                ) : (
                                    "Guardar cambios"
                                )}
                            </button>
                        </div>

                    </form>
                </div>
            </section>
        </div>
    );
};

export default EditProduct;