import AboutCoffee from '../components/AboutCoffee'
import Benefits from '../components/Benefits'
import BrandsCarousel from '../components/BrandsCarousel'
import CTA from '../components/Cta/CTA'
import FeaturedProducts from '../components/FeaturedProducts'
import Hero from '../components/Hero'

const Home = () => {
    return (
        <div className='pt-2.5'>
            <Hero />
            <BrandsCarousel />
            <FeaturedProducts />
            <AboutCoffee />
            <Benefits />
            <CTA />
        </div>
    )
}

export default Home