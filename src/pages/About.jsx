import { useEffect, useRef } from "react";
import img1 from "../assets/images/about-1.jpg";
import img2 from "../assets/images/about-2.jpg";
import Reveal from "../components/Reveal";
import { VALUES, OFFERINGS } from "../components/About/AboutConfig";


const About = () => {
    return (
        <>
            <section className="w-full bg-[#fafaf8] pt-28 pb-24 px-6 md:px-20 overflow-hidden">
                <div className="max-w-6xl mx-auto flex flex-col gap-28">

                    {/* ── Hero ── */}
                    <div className="text-center max-w-3xl mx-auto flex flex-col gap-6">
                        <Reveal>
                            <span className="text-[11px] uppercase tracking-[0.4em] text-stone-400">
                                Sobre nosotros
                            </span>
                        </Reveal>

                        <Reveal delay={80}>
                            <h1 className="text-4xl md:text-6xl font-light text-stone-900 leading-tight tracking-tight">
                                Una experiencia<br />
                                <em className="not-italic text-stone-500">alrededor del café</em>
                            </h1>
                        </Reveal>

                        <Reveal delay={160}>
                            <p className="text-stone-500 text-lg leading-relaxed max-w-xl mx-auto">
                                Creamos un espacio donde diferentes perfiles, orígenes y estilos
                                se reúnen para ofrecer algo pensado para cada persona.
                            </p>
                        </Reveal>
                    </div>

                    {/* ── Values grid ── */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {VALUES.map((v, i) => (
                            <Reveal key={v.title} delay={i * 80}>
                                <div className="bg-white border border-stone-100 rounded-3xl p-6 flex flex-col gap-4
                                    hover:shadow-lg hover:shadow-stone-100 hover:-translate-y-1
                                    transition-all duration-300">
                                    <div className="w-10 h-10 rounded-2xl bg-stone-50 border border-stone-100
                                        flex items-center justify-center text-stone-600">
                                        {v.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-medium text-stone-800 mb-1">{v.title}</h3>
                                        <p className="text-xs text-stone-500 leading-relaxed">{v.desc}</p>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>

                    {/* ── Block 1: Visión ── */}
                    <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
                        <div className="flex flex-col gap-6 max-w-xl">
                            <Reveal>
                                <span className="text-[10px] uppercase tracking-[0.35em] text-stone-400">
                                    01 — Visión
                                </span>
                            </Reveal>

                            <Reveal delay={60}>
                                <h2 className="text-2xl md:text-3xl font-light text-stone-900 leading-snug">
                                    Más allá de lo cotidiano
                                </h2>
                            </Reveal>

                            <Reveal delay={120}>
                                <p className="text-stone-600 leading-relaxed text-sm">
                                    Somos una tienda que busca llevar el café más allá de lo cotidiano,
                                    creando una experiencia donde cada producto tenga un propósito claro
                                    dentro de una selección bien pensada.
                                </p>
                            </Reveal>

                            <Reveal delay={160}>
                                <p className="text-stone-600 leading-relaxed text-sm">
                                    Nos enfocamos en reunir distintas propuestas que representen variedad,
                                    equilibrio y calidad, permitiendo a cada persona encontrar opciones
                                    que realmente se adapten a su gusto.
                                </p>
                            </Reveal>

                            <Reveal delay={200}>
                                <blockquote className="border-l-2 border-stone-300 pl-5 py-1">
                                    <p className="text-stone-500 text-sm italic leading-relaxed">
                                        "Más que vender café, buscamos construir una forma clara
                                        y accesible de descubrirlo."
                                    </p>
                                </blockquote>
                            </Reveal>
                        </div>

                        <Reveal delay={100}>
                            <div className="h-[480px] rounded-3xl overflow-hidden">
                                <img
                                    src={img1}
                                    alt="Granos de café seleccionados en Café Imperium"
                                    loading="lazy"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                                />
                            </div>
                        </Reveal>
                    </div>

                    {/* ── Full-width quote ── */}
                    <Reveal>
                        <div className="bg-stone-900 rounded-3xl px-10 py-14 text-center">
                            <p className="text-white text-2xl md:text-3xl font-light leading-relaxed tracking-tight max-w-2xl mx-auto">
                                "Cada taza cuenta una historia.<br />
                                <span className="text-stone-400">Nosotros te ayudamos a encontrar la tuya.</span>"
                            </p>
                        </div>
                    </Reveal>

                    {/* ── Block 2: Oferta ── */}
                    <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
                        <Reveal delay={100}>
                            <div className="h-[480px] rounded-3xl overflow-hidden md:order-1 order-2">
                                <img
                                    src={img2}
                                    alt="Preparación de café en Café Imperium"
                                    loading="lazy"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                                />
                            </div>
                        </Reveal>

                        <div className="flex flex-col gap-6 max-w-xl md:order-2 order-1">
                            <Reveal>
                                <span className="text-[10px] uppercase tracking-[0.35em] text-stone-400">
                                    02 — Oferta
                                </span>
                            </Reveal>

                            <Reveal delay={60}>
                                <h2 className="text-2xl md:text-3xl font-light text-stone-900 leading-snug">
                                    Qué encontrarás aquí
                                </h2>
                            </Reveal>

                            <Reveal delay={120}>
                                <p className="text-stone-600 leading-relaxed text-sm">
                                    Nuestra selección incluye cafés con distintos perfiles, intensidades
                                    y formatos, pensados para adaptarse a diferentes formas de consumo
                                    y métodos de preparación.
                                </p>
                            </Reveal>

                            <Reveal delay={160}>
                                <ul className="flex flex-col gap-3 mt-1" aria-label="Lo que ofrecemos">
                                    {OFFERINGS.map((item, i) => (
                                        <li key={i} className="flex items-center gap-3 text-sm text-stone-600">
                                            <span className="w-1.5 h-1.5 rounded-full bg-stone-400 shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </Reveal>

                            <Reveal delay={220}>
                                <p className="text-stone-500 leading-relaxed text-sm">
                                    Todo está pensado para que explorar, elegir y disfrutar café
                                    sea un proceso simple, claro y bien cuidado.
                                </p>
                            </Reveal>
                        </div>
                    </div>

                </div>
            </section>
        </>
    );
};

export default About;