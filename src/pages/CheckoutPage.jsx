import React, { useState, useMemo } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CheckoutPage = () => {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [cartItems]);

  const shipping = 5.00;
  const total = useMemo(() => subtotal + shipping, [subtotal, shipping]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simular un proceso de pago con una API
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    
    toast.success('¡Compra finalizada con éxito! 🎉', {
      position: "top-center",
      autoClose: 3000,
      theme: "colored",
    });

    clearCart(); // Vacía el carrito
    navigate('/products'); // Redirige a la página de productos
  };

  if (cartItems.length === 0) {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-info" role="alert">
          No hay productos en tu carrito.
        </div>
        <Link to="/products" className="btn btn-primary mt-3">
          Explorar Productos
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5 animate__animated animate__fadeIn">
      <h1 className="h2 fw-bold text-dark mb-4">Finalizar Compra</h1>
      <div className="row g-4">
        {/* Columna izquierda: Formulario de Pago */}
        <div className="col-lg-8">
          <div className="card shadow-sm border-0 rounded-4 p-4">
            <h3 className="h5 fw-bold mb-3">Información de Envío</h3>
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label htmlFor="name" className="form-label">Nombre completo</label>
                  <input type="text" className="form-control" id="name" name="name" value={formData.name} onChange={handleInputChange} required />
                </div>
                <div className="col-md-6">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input type="email" className="form-control" id="email" name="email" value={formData.email} onChange={handleInputChange} required />
                </div>
                <div className="col-12">
                  <label htmlFor="address" className="form-label">Dirección</label>
                  <input type="text" className="form-control" id="address" name="address" value={formData.address} onChange={handleInputChange} required />
                </div>
                <div className="col-md-6">
                  <label htmlFor="city" className="form-label">Ciudad</label>
                  <input type="text" className="form-control" id="city" name="city" value={formData.city} onChange={handleInputChange} required />
                </div>
                <div className="col-md-6">
                  <label htmlFor="zip" className="form-label">Código Postal</label>
                  <input type="text" className="form-control" id="zip" name="zip" value={formData.zip} onChange={handleInputChange} required />
                </div>
              </div>

              <hr className="my-4" />

              <h3 className="h5 fw-bold mb-3">Información de Pago</h3>
              <div className="row g-3">
                <div className="col-12">
                  <label htmlFor="cardNumber" className="form-label">Número de tarjeta</label>
                  <input type="text" className="form-control" id="cardNumber" name="cardNumber" value={formData.cardNumber} onChange={handleInputChange} required />
                </div>
                <div className="col-md-6">
                  <label htmlFor="cardExpiry" className="form-label">Fecha de vencimiento</label>
                  <input type="text" className="form-control" id="cardExpiry" name="cardExpiry" placeholder="MM/AA" value={formData.cardExpiry} onChange={handleInputChange} required />
                </div>
                <div className="col-md-6">
                  <label htmlFor="cardCvc" className="form-label">CVC</label>
                  <input type="text" className="form-control" id="cardCvc" name="cardCvc" value={formData.cardCvc} onChange={handleInputChange} required />
                </div>
              </div>
              
              <button type="submit" className="btn btn-primary btn-lg w-100 mt-4" disabled={isSubmitting}>
                {isSubmitting ? 'Procesando...' : 'Finalizar Compra'}
              </button>
            </form>
          </div>
        </div>

        {/* Columna derecha: Resumen de la Orden */}
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 rounded-4 p-4 sticky-top" style={{ top: '20px' }}>
            <h3 className="h4 fw-bold mb-3">Resumen de la Orden</h3>
            <ul className="list-group list-group-flush mb-3">
              {cartItems.map(item => (
                <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center px-0">
                  <span>{item.name} <span className="text-muted">({item.quantity})</span></span>
                  <span className="fw-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;