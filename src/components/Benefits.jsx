import { useEffect, useRef } from "react";
import Reveal from "./Reveal";

const Benefits = () => {
    const BENEFITS = [
        {
            title: "Envíos rápidos",
            desc: "Recibe tu pedido en el menor tiempo posible con procesos logísticos eficientes.",
            icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                </svg>
            ),
        },
        {
            title: "Compra segura",
            desc: "Tu información está protegida con métodos de pago confiables y seguros.",
            icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
            ),
        },
        {
            title: "Proceso sencillo",
            desc: "Una experiencia de compra clara e intuitiva de principio a fin.",
            icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" />
                </svg>
            ),
        },
    ];

    return (
        <>
            <section className="w-full bg-stone-100 py-32 px-6 md:px-20 overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-col gap-20">
                    <div className="text-center max-w-2xl mx-auto flex flex-col gap-5">
                        <Reveal>
                            <span className="text-[11px] uppercase tracking-[0.4em] text-stone-400">
                                Ventajas
                            </span>
                        </Reveal>

                        <Reveal delay={80}>
                            <h2 className="text-3xl md:text-5xl font-light text-stone-900 leading-tight tracking-tight">
                                Compra con confianza
                            </h2>
                        </Reveal>

                        <Reveal delay={140}>
                            <p className="text-stone-500 leading-relaxed text-base md:text-lg">
                                Cuidamos cada detalle para ofrecer una experiencia de compra
                                clara, segura y sin complicaciones.
                            </p>
                        </Reveal>
                    </div>

                    {/* Cards grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {BENEFITS.map((item, i) => (
                            <Reveal key={item.title} delay={i * 100}>
                                <div className="group relative bg-white rounded-3xl p-8 border border-stone-200
                                    hover:-translate-y-2 hover:shadow-2xl hover:shadow-stone-200/60
                                    transition-all duration-500 overflow-hidden h-full flex flex-col">

                                    {/* Gradient glow — fixed with bg-gradient-to-b */}
                                    <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100
                                        transition-opacity duration-500 pointer-events-none
                                        bg-gradient-to-b from-transparent to-stone-50" />

                                    {/* Icon */}
                                    <div className="relative w-11 h-11 rounded-2xl bg-stone-50 border border-stone-200
                                        flex items-center justify-center text-stone-700 mb-6
                                        group-hover:bg-stone-900 group-hover:text-white group-hover:border-stone-900
                                        transition-all duration-300">
                                        {item.icon}
                                    </div>

                                    {/* Text */}
                                    <div className="relative flex flex-col gap-2 flex-1">
                                        <h3 className="text-base font-medium text-stone-900">
                                            {item.title}
                                        </h3>
                                        <p className="text-stone-500 leading-relaxed text-sm">
                                            {item.desc}
                                        </p>
                                    </div>

                                    {/* Animated bottom line */}
                                    <div className="relative mt-8 h-px w-0 bg-amber-400 group-hover:w-full transition-all duration-500" />
                                </div>
                            </Reveal>
                        ))}
                    </div>

                </div>
            </section>
        </>
    );
};

export default Benefits;