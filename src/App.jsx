import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ProductListPage from './pages/ProductListPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import UserProfilePage from './pages/UserProfilePage';
import { AuthProvider } from './context/AuthContext'; // Importa el proveedor
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <AuthProvider> {/* Envuelve la aplicación con el proveedor de autenticación */}
      <CartProvider>
        <Navbar />
        <main style={{ minHeight: 'calc(100vh - 120px)' }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductListPage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/profile" element={<UserProfilePage />} />
            <Route path="/about" element={<div><h1>Acerca de Nosotros</h1><p>Esta es la página de información.</p></div>} />
          </Routes>
        </main>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;