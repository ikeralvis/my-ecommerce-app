import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom'; // Para obtener el ID del producto de la URL
import { useCart } from '../context/CartContext'; // Para añadir el producto al carrito
import { toast } from 'react-toastify'; // Para mostrar notificaciones
import { products } from '../utils/productsData'; // Importa los datos de los productos

// Componente para la página de detalles de un producto.
const ProductDetailPage = () => {
  const { id } = useParams(); // Obtiene el ID del producto de los parámetros de la URL (ej. /products/1)
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart(); // Obtiene la función para añadir al carrito del contexto

  // useEffect para cargar los datos del producto cuando el ID cambie.
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        // Simula una llamada a una API para obtener los detalles del producto
        await new Promise(resolve => setTimeout(resolve, 500));
        const foundProduct = products.find(p => p.id === id); // Busca el producto por ID
        if (foundProduct) {
          setProduct(foundProduct);
        } else {
          setError('Producto no encontrado.');
        }
      } catch (err) {
        setError('Error al cargar el producto.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]); // Dependencia del ID: recarga si el ID en la URL cambia

  // Maneja la adición del producto al carrito
  const handleAddToCart = () => {
    if (product) {
      addToCart({ ...product, quantity: 1 }); // Añade el producto con cantidad 1
      toast.success(`${product.name} añadido al carrito!`); // Muestra una notificación
    }
  };

  // Renderizado condicional según el estado de carga y error
  if (loading) return <div className="container text-center mt-5"><div className="spinner-border text-primary" role="status"><span className="visually-hidden">Cargando...</span></div></div>;
  if (error) return <div className="container text-center mt-5"><div className="alert alert-danger" role="alert">{error}</div></div>;
  if (!product) return <div className="container text-center mt-5"><div className="alert alert-warning" role="alert">Producto no disponible.</div></div>;

  return (
    <div className="container p-5">
      <div className="card shadow-lg">
        <div className="row g-0">
          <div className="col-md-6">
            <img src={product.imageUrl} alt={product.name} className="img-fluid rounded-start" />
          </div>
          <div className="col-md-6 d-flex flex-column">
            <div className="card-body">
              <h1 className="card-title display-5 fw-bold">{product.name}</h1>
              <p className="card-text text-secondary">{product.description}</p>
              <h4 className="card-text fw-bold text-success mt-4">${product.price.toFixed(2)}</h4>
            </div>
            <div className="card-footer bg-white border-0 pt-0">
              <button
                onClick={handleAddToCart}
                className="btn btn-success btn-lg w-100"
              >
                Añadir al Carrito
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;