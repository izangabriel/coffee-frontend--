import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import CreateProduct from './components/CreateProduct'
import ShopLayout from './layouts/ShopLayout'
import AuthLayout from './layouts/AuthLayout'
import AdminLayout from './layouts/AdminLayout'
import AdminProducts from './components/AdminProducts'
import CreateAdmin from './components/CreateAdmin'
import { useAuth } from './contexts/AuthContext'
import Login from './components/Login'
import Register from './components/Register'
import Home from './pages/Home'
import Products from './pages/Products'
import About from './pages/About'
import AdminRoute from './components/ProtectedRoute'
import ProductDetail from './pages/ProductDetail'
import EditProduct from './components/EditProduct'
import Checkout from './pages/Checkout'
import OrderConfirmation from './pages/OrderConfirmation'
import AdminOrders from './components/AdminOrders'
import AdminUsers from './components/adminUsers'
import AdminDashboard from './components/Admindashboard'
import ContactUs from './pages/ContactUs'
import NotFound from './pages/NotFound'

function App() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<ShopLayout />}>
        <Route index element={<Home />} />
        <Route path="products">
          <Route index element={<Products />} />
          <Route path=":productId" element={<ProductDetail />} />
        </Route>
        <Route path="about" element={<About />} />
        <Route path="contactUs" element={<ContactUs />} />

        {/* Rutas de checkout y órdenes */}
        <Route
          path="checkout"
          element={user ? <Checkout /> : <Navigate to="/auth" />}
        />
        <Route
          path="orders/:id"
          element={user ? <OrderConfirmation /> : <Navigate to="/auth" />}
        />
      </Route>

      <Route path="/auth" element={<AuthLayout />}>
        <Route index element={user ? <Navigate to="/" /> : <Login />} />
        <Route path="register" element={user ? <Navigate to="/" /> : <Register />} />
      </Route>

      <Route path="/admin" element={<AdminRoute />}>
        <Route element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="adminProducts" element={<AdminProducts />} />
          <Route path="createProducts" element={<CreateProduct />} />
          <Route path="createAdmin" element={<CreateAdmin />} />
          <Route path="products/edit/:id" element={<EditProduct />} />
          <Route path="adminOrders" element={<AdminOrders />} />
          <Route path="adminUsers" element={<AdminUsers />} />
        </Route>
      </Route>

      <Route path='*' element={<NotFound />} />
    </Routes>
  )
}

export default App