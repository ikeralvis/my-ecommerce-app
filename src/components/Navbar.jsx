import React, { useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext'; // Importa el hook de autenticación

const Navbar = () => {
  const { cartItems } = useCart();
  const { currentUser, logout } = useAuth(); // Obtén el usuario y la función de logout
  const navbarCollapseRef = useRef(null);
  const totalItems = useMemo(() => cartItems.reduce((acc, item) => acc + item.quantity, 0), [cartItems]);

  const closeNavbar = () => {
    if (window.bootstrap && navbarCollapseRef.current) {
      const bsCollapse = window.bootstrap.Collapse.getInstance(navbarCollapseRef.current) || new window.bootstrap.Collapse(navbarCollapseRef.current, { toggle: false });
      bsCollapse.hide();
    }
  };

  const handleLogout = () => {
    logout(); // Llama a la función de logout del contexto
    closeNavbar();
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom shadow-sm">
      <div className="container px-4">
        <Link 
          to="/" 
          className="navbar-brand fs-4 fw-bolder" 
          onClick={closeNavbar}
        >
          Tienda Digital
        </Link>
        
        <button 
          className="navbar-toggler border-0" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav" 
          aria-controls="navbarNav" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div 
          className="collapse navbar-collapse justify-content-center" 
          id="navbarNav"
          ref={navbarCollapseRef}
        >
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fw-semibold">
            <li className="nav-item">
              <Link to="/products" className="nav-link px-3" onClick={closeNavbar}>Productos</Link>
            </li>
            <li className="nav-item">
              <Link to="/" className="nav-link px-3" onClick={closeNavbar}>Inicio</Link>
            </li>
            <li className="nav-item">
              <Link to="/about" className="nav-link px-3" onClick={closeNavbar}>Nosotros</Link>
            </li>
          </ul>
        </div>
        
        {/* Íconos de usuario y carrito */}
        <div className="d-flex align-items-center">
          {currentUser ? (
            // Si hay usuario logueado
            <>
              <Link to="/profile" className="nav-link text-dark fw-bold me-3" onClick={closeNavbar}>
                Hola, {currentUser.name}!
              </Link>
              <button className="btn btn-link nav-link text-dark fw-bold me-3" onClick={handleLogout}>
                Cerrar Sesión
              </button>
            </>
          ) : (
            // Si no hay usuario
            <>
              <Link to="/login" className="nav-link text-dark fw-bold me-3" onClick={closeNavbar}>
                Iniciar Sesión
              </Link>
              <Link to="/signup" className="nav-link text-dark fw-bold me-3" onClick={closeNavbar}>
                Regístrate
              </Link>
            </>
          )}

          {/* Ícono del carrito */}
          <Link 
            to="/cart" 
            className="nav-link position-relative text-dark fw-bold" 
            onClick={closeNavbar}
          >
            <ShoppingCart size={24} className="me-2" />
            {totalItems > 0 && (
              <span className="badge bg-primary rounded-pill position-absolute top-0 start-100 translate-middle">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;