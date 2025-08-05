// src/utils/auth.js

// Base de datos de usuarios de prueba
const mockUsers = [
  { email: 'user@example.com', password: 'password123', name: 'Usuario Prueba' },
];

/**
 * Simula el inicio de sesión.
 * @param {string} email - Email del usuario.
 * @param {string} password - Contraseña del usuario.
 * @returns {Promise<object>} - Promesa que resuelve con el objeto de usuario o rechaza con un error.
 */
export const loginUser = async (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = mockUsers.find(u => u.email === email && u.password === password);
      if (user) {
        resolve({
          name: user.name,
          email: user.email
        });
      } else {
        reject(new Error('Email o contraseña incorrectos.'));
      }
    }, 1000); // Simula un retraso de 1 segundo
  });
};

/**
 * Simula el registro de un nuevo usuario.
 * @param {string} name - Nombre del nuevo usuario.
 * @param {string} email - Email del nuevo usuario.
 * @param {string} password - Contraseña del nuevo usuario.
 * @returns {Promise<object>} - Promesa que resuelve con el objeto de usuario registrado.
 */
export const signupUser = async (name, email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const isEmailTaken = mockUsers.some(u => u.email === email);
      if (isEmailTaken) {
        reject(new Error('Este email ya está registrado.'));
      } else {
        const newUser = { name, email, password };
        mockUsers.push(newUser); // Añade el nuevo usuario a la "base de datos"
        resolve({
          name: newUser.name,
          email: newUser.email
        });
      }
    }, 1500); // Simula un retraso de 1.5 segundos
  });
};