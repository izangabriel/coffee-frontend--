import { Outlet } from "react-router-dom"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

const ShopLayout = () => {

    return (
        <div>
            <header>
                <Navbar />
            </header>

            <main className="mt-16">
                <Outlet />
            </main>

            <footer>
                <Footer />
            </footer>
        </div>
    )
}

export default ShopLayout