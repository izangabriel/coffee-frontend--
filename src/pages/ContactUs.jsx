import { useState } from "react";
import Reveal from "../components/Reveal";


const CONTACT_INFO = [
    {
        label: "Email",
        value: "hola@cafeimperium.mx",
        href: "mailto:hola@cafeimperium.mx",
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
            </svg>
        )
    },
    {
        label: "Teléfono",
        value: "+52 55 1234 5678",
        href: "tel:+525512345678",
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
        )
    },
    {
        label: "Ubicación",
        value: "Ciudad de México, México",
        href: null,
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round"
                    d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round"
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
        )
    },
    {
        label: "Horario",
        value: "Lun–Vie, 9:00–18:00",
        href: null,
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round"
                    d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    }
];

const ContactUs = () => {
    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
    const [sent, setSent] = useState(false);
    const [sending, setSending] = useState(false);

    const handleChange = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSending(true);
        // Simulamos una coneccion real a un servodor de mensajeria
        await new Promise(res => setTimeout(res, 1200));
        setSent(true);
        setSending(false);
    };

    const isComplete = Object.values(form).every(v => v.trim() !== "");

    return (
        <>
            <div className="min-h-screen bg-stone-50">
                <section className="bg-stone-900 text-white py-24 px-6 md:px-20">
                    <div className="max-w-4xl mx-auto">
                        <Reveal>
                            <span className="text-[11px] uppercase tracking-[0.4em] text-stone-500">
                                Contáctanos
                            </span>
                        </Reveal>
                        <Reveal delay={80}>
                            <h1 className="text-4xl md:text-6xl font-light tracking-tight mt-4 leading-tight">
                                Estamos aquí
                                <br />
                                <em className="not-italic text-stone-400">para ayudarte</em>
                            </h1>
                        </Reveal>
                        <Reveal delay={140}>
                            <p className="text-stone-400 text-base md:text-lg leading-relaxed mt-6 max-w-xl">
                                ¿Tienes preguntas sobre nuestros productos, un pedido o simplemente
                                quieres saber más sobre el mundo del café? Escríbenos.
                            </p>
                        </Reveal>
                    </div>
                </section>

                <section className="py-20 px-6 md:px-20">
                    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">

                        <Reveal>
                            <div className="bg-white rounded-3xl border border-stone-100 p-8 shadow-sm">
                                {sent ? (
                                    <div className="flex flex-col items-center justify-center text-center gap-4 py-12">
                                        <div className="w-14 h-14 rounded-full bg-green-50 border border-green-100 flex items-center justify-center">
                                            <svg className="w-7 h-7 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <h3 className="text-lg font-medium text-stone-900">¡Mensaje enviado!</h3>
                                        <p className="text-sm text-stone-500 leading-relaxed max-w-xs">
                                            Gracias por contactarnos. Te responderemos en menos de 24 horas.
                                        </p>
                                        <button
                                            onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                                            className="mt-2 text-sm text-stone-400 hover:text-stone-700 underline transition-colors"
                                        >
                                            Enviar otro mensaje
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <h2 className="text-xl font-medium text-stone-900 mb-6">
                                            Envíanos un mensaje
                                        </h2>

                                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                                            <div className="grid sm:grid-cols-2 gap-4">
                                                <div className="flex flex-col gap-1.5">
                                                    <label className="text-[11px] uppercase tracking-widest text-stone-400">
                                                        Nombre
                                                    </label>
                                                    <input
                                                        name="name"
                                                        value={form.name}
                                                        onChange={handleChange}
                                                        placeholder="Tu nombre"
                                                        className="border border-stone-200 rounded-xl px-4 py-3 text-sm text-stone-800
                                                            focus:outline-none focus:border-stone-900 focus:ring-2 focus:ring-stone-100
                                                            placeholder:text-stone-300 transition-all duration-200"
                                                    />
                                                </div>
                                                <div className="flex flex-col gap-1.5">
                                                    <label className="text-[11px] uppercase tracking-widest text-stone-400">
                                                        Email
                                                    </label>
                                                    <input
                                                        name="email"
                                                        type="email"
                                                        value={form.email}
                                                        onChange={handleChange}
                                                        placeholder="tu@email.com"
                                                        className="border border-stone-200 rounded-xl px-4 py-3 text-sm text-stone-800
                                                            focus:outline-none focus:border-stone-900 focus:ring-2 focus:ring-stone-100
                                                            placeholder:text-stone-300 transition-all duration-200"
                                                    />
                                                </div>
                                            </div>

                                            <div className="flex flex-col gap-1.5">
                                                <label className="text-[11px] uppercase tracking-widest text-stone-400">
                                                    Asunto
                                                </label>
                                                <input
                                                    name="subject"
                                                    value={form.subject}
                                                    onChange={handleChange}
                                                    placeholder="¿En qué podemos ayudarte?"
                                                    className="border border-stone-200 rounded-xl px-4 py-3 text-sm text-stone-800
                                                        focus:outline-none focus:border-stone-900 focus:ring-2 focus:ring-stone-100
                                                        placeholder:text-stone-300 transition-all duration-200"
                                                />
                                            </div>

                                            <div className="flex flex-col gap-1.5">
                                                <label className="text-[11px] uppercase tracking-widest text-stone-400">
                                                    Mensaje
                                                </label>
                                                <textarea
                                                    name="message"
                                                    value={form.message}
                                                    onChange={handleChange}
                                                    rows={5}
                                                    placeholder="Cuéntanos más..."
                                                    className="border border-stone-200 rounded-xl px-4 py-3 text-sm text-stone-800
                                                        focus:outline-none focus:border-stone-900 focus:ring-2 focus:ring-stone-100
                                                        placeholder:text-stone-300 transition-all duration-200 resize-none"
                                                />
                                            </div>

                                            <button
                                                type="submit"
                                                disabled={!isComplete || sending}
                                                className="mt-2 w-full py-3 bg-stone-900 text-white text-sm tracking-widest uppercase
                                                    rounded-xl hover:bg-black transition-all duration-200
                                                    disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98]"
                                            >
                                                {sending ? "Enviando..." : "Enviar mensaje"}
                                            </button>
                                        </form>
                                    </>
                                )}
                            </div>
                        </Reveal>

                        <div className="flex flex-col gap-8">
                            <Reveal delay={80}>
                                <div>
                                    <h2 className="text-xl font-medium text-stone-900 mb-2">
                                        Información de contacto
                                    </h2>
                                    <p className="text-sm text-stone-500 leading-relaxed">
                                        También puedes encontrarnos directamente a través de
                                        cualquiera de estos canales.
                                    </p>
                                </div>
                            </Reveal>

                            <div className="flex flex-col gap-4">
                                {CONTACT_INFO.map((item, i) => (
                                    <Reveal key={item.label} delay={100 + i * 60}>
                                        <div className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-stone-100
                                            hover:shadow-md hover:shadow-stone-100 transition-all duration-300">
                                            <div className="w-10 h-10 rounded-xl bg-stone-50 border border-stone-100
                                                flex items-center justify-center text-stone-500 shrink-0">
                                                {item.icon}
                                            </div>
                                            <div>
                                                <p className="text-[10px] uppercase tracking-widest text-stone-400 mb-0.5">
                                                    {item.label}
                                                </p>
                                                {item.href ? (
                                                    <a
                                                        href={item.href}
                                                        className="text-sm text-stone-700 hover:text-stone-900 transition-colors"
                                                    >
                                                        {item.value}
                                                    </a>
                                                ) : (
                                                    <p className="text-sm text-stone-700">{item.value}</p>
                                                )}
                                            </div>
                                        </div>
                                    </Reveal>
                                ))}
                            </div>

                            <Reveal delay={360}>
                                <div className="p-5 bg-stone-900 rounded-2xl text-white">
                                    <p className="text-[10px] uppercase tracking-widest text-stone-400 mb-3">
                                        Síguenos
                                    </p>
                                    <div className="flex items-center gap-3">
                                        {[
                                            { label: "Instagram", href: "#" },
                                            { label: "Facebook", href: "#" },
                                            { label: "TikTok", href: "#" },
                                        ].map(social => (
                                            <a
                                                key={social.label}
                                                href={social.href}
                                                className="px-4 py-2 rounded-xl border border-white/20 text-xs text-stone-400
                                                    hover:bg-white/10 hover:text-white transition-all duration-200"
                                            >
                                                {social.label}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </Reveal>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
};

export default ContactUs;