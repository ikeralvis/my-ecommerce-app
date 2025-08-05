import React, { createContext, useState, useContext, useCallback } from 'react';

// 1. Crear el contexto del carrito.
// createContext devuelve un objeto con dos componentes: Provider y Consumer.
const CartContext = createContext(undefined);

// 2. Componente Proveedor del Carrito (CartProvider).
// Este componente envuelve a otros componentes y proporciona el estado del carrito
// y las funciones para manipularlo a todos sus hijos.
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]); // Estado local para los ítems del carrito

  // Función para añadir un producto al carrito.
  // useCallback memoiza la función para evitar re-renderizados innecesarios.
  const addToCart = useCallback((product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        // Si el producto ya está en el carrito, incrementa su cantidad.
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + (product.quantity || 1) }
            : item
        );
      } else {
        // Si el producto es nuevo, lo añade con una cantidad de 1 (o la que se especifique).
        return [...prevItems, { ...product, quantity: product.quantity || 1 }];
      }
    });
  }, []);

  // Función para eliminar un producto del carrito.
  const removeFromCart = useCallback((id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  }, []);

  // Función para actualizar la cantidad de un producto específico.
  const updateQuantity = useCallback((id, quantity) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(0, quantity) } : item // Asegura que la cantidad no sea negativa
      ).filter(item => item.quantity > 0) // Elimina el ítem si la cantidad llega a 0
    );
  }, []);

  // Función para vaciar completamente el carrito.
  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  // El `value` del Provider son los datos y funciones que estarán disponibles
  // para todos los componentes que usen `useCart()`.
  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

// 3. Custom Hook `useCart`.
// Este hook facilita el acceso al contexto del carrito desde cualquier componente.
// Si se usa fuera del `CartProvider`, lanzará un error.
export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};