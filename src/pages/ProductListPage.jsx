// src/pages/ProductListPage.jsx

import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination'; // Importa el nuevo componente de paginación
import { products } from '../utils/productsData';

// Componente para mostrar la lista de todos los productos.
const ProductListPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(8); // Número de productos por página

  const filteredProducts = useMemo(() => {
    if (!searchTerm) {
      return products;
    }
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [products, searchTerm]);

  // Lógica de paginación
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
    setCurrentPage(1); // Reiniciar la página al buscar
  };

  return (
    <div className="container p-5">
      <h1 className="h2 fw-bold text-dark mb-4 text-center">Nuestro Catálogo</h1>

      {/* Barra de Búsqueda */}
      <div className="row mb-5 justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="input-group input-group-lg shadow-sm rounded-pill overflow-hidden">
            <input
              type="text"
              className="form-control border-0 ps-4 py-3"
              placeholder="Buscar productos por nombre o descripción..."
              value={searchTerm}
              onChange={handleSearchChange}
              aria-label="Buscar productos"
            />
            <span className="input-group-text bg-white border-0 pe-4">
              <i className="bi bi-search text-muted"></i>
            </span>
          </div>
        </div>
      </div>

      {/* Mensaje si no se encuentran productos */}
      {filteredProducts.length === 0 && (
        <div className="alert alert-warning text-center mt-5" role="alert">
          <h4 className="alert-heading">¡No se encontraron productos!</h4>
          <p>Intenta ajustar tu búsqueda o explora otras categorías.</p>
          <button className="btn btn-outline-warning mt-3" onClick={() => setSearchTerm('')}>
            Mostrar todos los productos
          </button>
        </div>
      )}

      {/* Lista de Productos de la página actual */}
      <div className="row g-4">
        {currentProducts.map((product) => (
          <div key={product.id} className="col-12 col-sm-6 col-md-6 col-lg-4 col-xl-3 animate__animated animate__fadeInUp">
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {/* Componente de Paginación */}
      <Pagination
        productsPerPage={productsPerPage}
        totalProducts={filteredProducts.length}
        paginate={paginate}
        currentPage={currentPage}
      />
    </div>
  );
};

export default ProductListPage;
