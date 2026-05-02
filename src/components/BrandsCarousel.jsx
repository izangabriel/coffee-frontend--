import brand1 from "../assets/images/starbucks-logo.png";
import brand2 from "../assets/images/Nescafe-Logo.png";
import brand3 from "../assets/images/folgers-logo.png";
import brand4 from "../assets/images/garat-logo.png";

const BrandsCarousel = () => {
    const BRANDS = [
        { src: brand1, name: "Starbucks" },
        { src: brand2, name: "Nescafé" },
        { src: brand3, name: "Folgers" },
        { src: brand4, name: "Garat" },
    ];

    const LOOP = [...BRANDS, ...BRANDS];

    return (
        <>
            <section className="w-full bg-white py-16 overflow-hidden">
                <div className="max-w-7xl mx-auto mb-10 px-6 md:px-10">
                    <p className="text-xs uppercase tracking-[0.35em] text-stone-400">
                        Marcas disponibles
                    </p>
                </div>

                <div className="relative w-full overflow-hidden carousel-fade">
                    <div className="flex w-max carousel-track">
                        {LOOP.map((brand, i) => (
                            <div
                                key={i}
                                className="group flex items-center justify-center w-40 md:w-52 mx-8 shrink-0"
                            >
                                <img
                                    src={brand.src}
                                    alt={`Logo de ${brand.name}`}
                                    loading="lazy"
                                    className="max-h-10 w-auto object-contain
                                    grayscale opacity-50
                                    group-hover:grayscale-0 group-hover:opacity-100
                                    transition-all duration-300"
                                />
                            </div>
                        ))}
                    </div>
                </div>

            </section>
        </>
    )
}

export default BrandsCarousel;