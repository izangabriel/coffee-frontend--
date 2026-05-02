const StatusBadge = ({ status }) => {
    const STATUS_CONFIG = {
        pending: { label: "Pendiente", classes: "bg-amber-50 text-amber-600 border-amber-200" },
        paid: { label: "Pagado", classes: "bg-blue-50 text-blue-600 border-blue-200" },
        shipped: { label: "Enviado", classes: "bg-purple-50 text-purple-600 border-purple-200" },
        delivered: { label: "Entregado", classes: "bg-green-50 text-green-600 border-green-200" },
        cancelled: { label: "Cancelado", classes: "bg-red-50 text-red-500 border-red-200" },
    };

    const config = STATUS_CONFIG[status] ?? { label: status, classes: "bg-stone-100 text-stone-500 border-stone-200" };

    return (
        <span className={`text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border font-medium ${config.classes}`}>
            {config.label}
        </span>
    );
};

export default StatusBadge