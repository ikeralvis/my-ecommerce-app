import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { HashRouter as Router } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// ¡Importa tus estilos personalizados AQUI!
import './styles/custom.css'; // Asegúrate de que esta línea esté después de los estilos de Bootstrap y React-Toastify
// Si estás cargando Bootstrap desde un CDN en index.html, no necesitas importar su CSS aquí.


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Router>
      <App />
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </Router>
  </React.StrictMode>,
);