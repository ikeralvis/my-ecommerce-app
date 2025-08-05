import React, { useEffect } from 'react';
import { Link } from 'react-router-dom'; // Para enlazar a otras páginas
import { CheckCircle } from 'lucide-react'; // Icono de verificación

// Componente para la página de confirmación de pedido exitoso.
const OrderSuccessPage = () => {
  useEffect(() => {
    // Aquí podrías añadir lógica adicional que se ejecute una vez que la compra ha sido confirmada,
    // como enviar eventos de conversión a Google Analytics o limpiar estados globales específicos.
  }, []);

  return (
    <div className="container text-center p-5">
      <div className="card p-5 shadow-lg mx-auto" style={{ maxWidth: '600px' }}>
        <CheckCircle size={80} className="text-success mx-auto mb-4" /> {/* Icono grande de éxito */}
        <h1 className="h3 fw-bold mb-3">¡Compra Realizada con Éxito!</h1>
        <p className="lead text-muted mb-4">
          Gracias por tu compra. Recibirás una confirmación en tu correo electrónico.
        </p>
        <div className="d-grid gap-2"> {/* Botones para seguir navegando */}
          <Link
            to="/products"
            className="btn btn-primary btn-lg"
          >
            Seguir Comprando
          </Link>
          <Link
            to="/"
            className="btn btn-outline-secondary btn-lg"
          >
            Volver al Inicio
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;