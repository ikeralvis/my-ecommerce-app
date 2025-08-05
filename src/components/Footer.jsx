import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-top text-muted py-4 mt-auto">
      <div className="container text-center">
        <p className="mb-0">&copy; {new Date().getFullYear()} Tienda Digital. Todos los derechos reservados.</p>
        <p className="mb-0 mt-1">
          <a href="#" className="text-muted text-decoration-none mx-2">Política de Privacidad</a>
          <span className="text-muted">|</span>
          <a href="#" className="text-muted text-decoration-none mx-2">Términos de Servicio</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
