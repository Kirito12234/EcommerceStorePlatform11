import { Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import ScrollManager from './components/ScrollManager.jsx'
import AboutPage from './pages/AboutPage.jsx'
import CatalogPage from './pages/CatalogPage.jsx'
import CartPage from './pages/CartPage.jsx'
import CheckoutPage from './pages/CheckoutPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import HomePage from './pages/HomePage.jsx'
import LogInPage from './pages/LogInPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ProductPage from './pages/ProductPage.jsx'
import ShopPage from './pages/ShopPage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'

function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route element={<HomePage />} path="/" />
        <Route element={<AboutPage />} path="/about" />
        <Route element={<ContactPage />} path="/contact" />
        <Route element={<ShopPage />} path="/shop" />
        <Route element={<CatalogPage />} path="/categories/:slug" />
        <Route element={<CatalogPage type="collection" />} path="/collections/:slug" />
        <Route element={<ProductPage />} path="/products/:slug" />
        <Route element={<SignUpPage />} path="/signup" />
        <Route element={<LogInPage />} path="/login" />
        <Route
          element={
            <ProtectedRoute requestedAction="Cart">
              <CartPage />
            </ProtectedRoute>
          }
          path="/cart"
        />
        <Route
          element={
            <ProtectedRoute requestedAction="Checkout">
              <CheckoutPage />
            </ProtectedRoute>
          }
          path="/checkout"
        />
        <Route element={<NotFoundPage />} path="*" />
      </Routes>
    </>
  )
}

export default App
