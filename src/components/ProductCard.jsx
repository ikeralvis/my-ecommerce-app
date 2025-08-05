import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Componente reutilizable para mostrar una tarjeta de producto.
 * @param {object} product - El objeto del producto a mostrar.
 */
const ProductCard = ({ product }) => {
  return (
    // Usa flexbox para que las tarjetas tengan la misma altura
    <div className="card h-100 shadow-lg border-0 rounded-3 overflow-hidden transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
      <img
        src={product.imageUrl}
        className="card-img-top"
        alt={product.name}
        style={{ height: '250px', objectFit: 'cover' }}
        loading="lazy" // Carga perezosa para mejorar el rendimiento
      />
      <div className="card-body d-flex flex-column p-4">
        <h5 className="card-title fw-bold text-dark">{product.name}</h5>
        <p className="card-text text-muted mb-2">{product.description.slice(0, 70)}...</p>
        <p className="card-text fw-bold text-success mt-auto fs-4 mb-3">${product.price.toFixed(2)}</p>
        <Link to={`/products/${product.id}`} className="btn btn-primary w-100 mt-2">
          Ver Detalles
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;