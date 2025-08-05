import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2 } from 'lucide-react';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  // Calcular el subtotal de todos los productos en el carrito
  const subtotal = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [cartItems]);

  const shipping = 5.00; // Tarifa de envío fija
  const total = useMemo(() => subtotal + shipping, [subtotal, shipping]);

  // Si el carrito está vacío, muestra un mensaje
  if (cartItems.length === 0) {
    return (
      <div className="container py-5 text-center">
        <div className="card shadow-lg p-5 rounded-4 animate__animated animate__fadeIn">
          <h2 className="display-6 fw-bold mb-3">Tu carrito está vacío.</h2>
          <p className="lead text-muted mb-4">
            Parece que aún no has añadido ningún producto.
          </p>
          <Link to="/products" className="btn btn-primary btn-lg mt-3">
            Explorar Productos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5 animate__animated animate__fadeIn">
      <h1 className="h2 fw-bold text-dark mb-4">Tu Carrito de Compras</h1>
      <div className="row g-4">
        {/* Columna izquierda: Lista de Productos */}
        <div className="col-lg-8">
          <div className="card shadow-sm border-0 rounded-4 p-4">
            <ul className="list-group list-group-flush">
              {cartItems.map(item => (
                <li
                  key={item.id}
                  className="list-group-item d-flex justify-content-between align-items-center p-3 animate__animated animate__fadeInUp"
                >
                  <div className="d-flex align-items-center">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="img-fluid rounded me-3"
                      style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                    />
                    <div className="ms-2">
                      <h5 className="fw-bold mb-0">{item.name}</h5>
                      <span className="text-muted">${item.price.toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="d-flex align-items-center">
                    {/* Control de Cantidad */}
                    <div className="input-group me-3" style={{ width: '130px' }}>
                      <button
                        className="btn btn-outline-secondary"
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>
                      <input
                        type="text"
                        className="form-control text-center"
                        value={item.quantity}
                        readOnly
                      />
                      <button
                        className="btn btn-outline-secondary"
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    {/* Botón de Eliminar */}
                    <button
                      className="btn btn-outline-danger"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Columna derecha: Resumen de la Compra */}
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 rounded-4 p-4 sticky-top" style={{ top: '20px' }}>
            <h3 className="h4 fw-bold mb-3">Resumen de la Orden</h3>
            <ul className="list-group list-group-flush mb-3">
              <li className="list-group-item d-flex justify-content-between align-items-center px-0">
                Subtotal
                <span className="fw-semibold">${subtotal.toFixed(2)}</span>
              </li>
              <li className="list-group-item d-flex justify-content-between align-items-center px-0">
                Envío
                <span className="fw-semibold">${shipping.toFixed(2)}</span>
              </li>
              <li className="list-group-item d-flex justify-content-between align-items-center px-0 fw-bold">
                Total
                <span className="fw-bolder fs-5">${total.toFixed(2)}</span>
              </li>
            </ul>
            <Link to="/checkout" className="btn btn-primary btn-lg w-100 mt-2">
              Finalizar Compra
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;