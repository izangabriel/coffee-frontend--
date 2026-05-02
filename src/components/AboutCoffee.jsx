import imgGrano from "../assets/images/cafe-grano.jpg";
import Reveal from "../components/Reveal"

const AboutCoffee = () => {

    const HIGHLIGHTS = [
        { label: "Variedad de perfiles y tuestes", accent: "border-amber-200" },
        { label: "Selección de distintos orígenes", accent: "border-amber-300" },
        { label: "Calidad y frescura garantizada", accent: "border-amber-400" },
    ];

    const STATS = [
        { value: "20+", label: "Orígenes" },
        { value: "100%", label: "Artesanal" },
    ];

    return (
        <>
            <section className="w-full bg-stone-50 py-28 px-6 md:px-20 overflow-hidden">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

                    <div className="flex flex-col gap-6 max-w-xl">

                        <Reveal>
                            <span className="text-[11px] uppercase tracking-[0.35em] text-stone-400">
                                Nuestra selección
                            </span>
                        </Reveal>

                        <Reveal delay={80}>
                            <h2 className="text-4xl md:text-5xl font-light text-stone-900 leading-tight tracking-tight">
                                Una experiencia
                                <br className="hidden md:block" />
                                <em className="not-italic text-stone-500">
                                    {" "}cuidadosamente
                                </em>
                                <br className="hidden md:block" />
                                seleccionada
                            </h2>
                        </Reveal>

                        <Reveal delay={140}>
                            <p className="text-stone-600 leading-relaxed text-base md:text-lg">
                                Reunimos una variedad de cafés con distintos perfiles, orígenes
                                y métodos, pensados para adaptarse a cada preferencia.
                            </p>
                        </Reveal>

                        <Reveal delay={180}>
                            <p className="text-stone-500 leading-relaxed text-sm">
                                Nuestra selección abarca desde opciones tradicionales hasta
                                propuestas más contemporáneas, ofreciendo una experiencia
                                completa en cada taza.
                            </p>
                        </Reveal>

                        <Reveal delay={220}>
                            <ul
                                aria-label="Características de nuestra selección"
                                className="flex flex-col gap-3 mt-2"
                            >
                                {HIGHLIGHTS.map((item, i) => (
                                    <li
                                        key={i}
                                        className={`border-l-2 ${item.accent} pl-4 text-sm text-stone-700`}
                                    >
                                        {item.label}
                                    </li>
                                ))}
                            </ul>
                        </Reveal>

                        <Reveal delay={280}>
                            <div className="flex items-center gap-8 mt-4 pt-6 border-t border-stone-200">
                                {STATS.map((s) => (
                                    <div key={s.label} className="flex flex-col gap-0.5">
                                        <span className="text-2xl font-semibold text-stone-900 tracking-tight">
                                            {s.value}
                                        </span>
                                        <span className="text-xs text-stone-400 uppercase tracking-widest">
                                            {s.label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </Reveal>
                    </div>

                    <Reveal delay={120} className="h-full">
                        <div className="relative w-full h-[520px] md:h-[650px] overflow-hidden rounded-3xl group">

                            <img
                                src={imgGrano}
                                alt="Granos de café de selección artesanal en Café Imperium"
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />

                            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">

                                <div className="bg-white/90 backdrop-blur-md rounded-2xl px-5 py-3.5 shadow-lg border border-white/60">
                                    <p className="text-xs uppercase tracking-widest text-stone-400 mb-0.5">
                                        Café Imperium
                                    </p>
                                    <p className="text-sm font-medium text-stone-800">
                                        Selección artesanal
                                    </p>
                                </div>

                                <div className="bg-stone-900/80 backdrop-blur-md rounded-2xl px-4 py-3 shadow-lg shrink-0">
                                    <p className="text-[10px] uppercase tracking-widest text-stone-400 mb-0.5">
                                        Orígenes
                                    </p>
                                    <p className="text-lg font-semibold text-white leading-none">
                                        20+
                                    </p>
                                </div>

                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>
        </>
    );
};

export default AboutCoffee;