import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard'; // Importa el nuevo componente de tarjeta de producto
import { products } from '../utils/productsData'; // Importa los datos de los productos

const HomePage = () => {
  // Simular productos destacados (los 3 primeros productos, por ejemplo)
  const featuredProducts = products.slice(0, 3);

  return (
    <>
      {/* Sección Hero: Diseño moderno y de impacto */}
      <div className="bg-primary text-white text-center py-5">
        <div className="container py-5">
          <h1 className="display-3 fw-bolder mb-3 animate__animated animate__fadeInDown text-white">
            Descubre tu Próxima Solución Digital
          </h1>
          <p className="lead fs-5 mb-5 animate__animated animate__fadeInUp animate__delay-1s text">
            Explora nuestra colección de cursos, plantillas y herramientas de desarrollo.
          </p>
          <Link
            to="/products"
            className="btn btn-light btn-lg fw-bold px-5 py-3 rounded-pill animate__animated animate__zoomIn animate__delay-2s"
          >
            Ver Catálogo Completo
          </Link>
        </div>
      </div>

      {/* Sección de Productos Destacados */}
      <div className="container my-5">
        <div className="text-center mb-5">
          <h2 className="display-6 fw-bold text-dark">Productos Destacados</h2>
          <p className="text-muted fs-5">Descubre lo más popular de nuestra tienda.</p>
        </div>
        <div className="row g-4">
          {featuredProducts.map((product) => (
            <div key={product.id} className="col-12 col-md-6 col-lg-4">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
        <div className="text-center mt-5">
          <Link to="/products" className="btn btn-outline-primary btn-lg">
            Ver Todos los Productos
          </Link>
        </div>
      </div>
    </>
  );
};

export default HomePage;