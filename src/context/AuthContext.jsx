import React, { createContext, useContext, useState } from 'react';

// 1. Crear el contexto
const AuthContext = createContext();

// 2. Crear el hook personalizado para usar el contexto
export const useAuth = () => {
  return useContext(AuthContext);
};

// 3. Crear el proveedor del contexto
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  
  // Función de login (simulada)
  const login = (user) => {
    // Aquí normalmente harías una llamada a la API
    // Por ahora, simplemente guardamos el usuario
    setCurrentUser(user);
    console.log('Usuario ha iniciado sesión:', user.email);
  };

  // Función de logout (simulada)
  const logout = () => {
    // Aquí normalmente limpiarías el token de autenticación
    // Por ahora, simplemente eliminamos el usuario del estado
    setCurrentUser(null);
    console.log('Usuario ha cerrado sesión.');
  };

  const value = {
    currentUser,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};