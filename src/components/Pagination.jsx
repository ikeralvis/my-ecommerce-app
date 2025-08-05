// src/components/Pagination.jsx

import React from 'react';

const Pagination = ({ productsPerPage, totalProducts, paginate, currentPage }) => {
  const pageNumbers = [];

  for (let i = 1; i <= Math.ceil(totalProducts / productsPerPage); i++) {
    pageNumbers.push(i);
  }

  return (
    <nav className="d-flex justify-content-center mt-5">
      <ul className="pagination shadow-sm rounded-pill overflow-hidden">
        {/* Botón "Anterior" */}
        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
          <a
            className="page-link border-0 text-muted"
            onClick={() => paginate(currentPage - 1)}
            aria-label="Previous"
            style={{ cursor: 'pointer' }}
          >
            &laquo;
          </a>
        </li>

        {/* Números de página */}
        {pageNumbers.map(number => (
          <li key={number} className={`page-item ${number === currentPage ? 'active' : ''}`}>
            <a
              onClick={() => paginate(number)}
              className={`page-link border-0 ${number === currentPage ? 'bg-primary text-white' : 'text-muted'}`}
              style={{ cursor: 'pointer' }}
            >
              {number}
            </a>
          </li>
        ))}

        {/* Botón "Siguiente" */}
        <li className={`page-item ${currentPage === pageNumbers.length ? 'disabled' : ''}`}>
          <a
            className="page-link border-0 text-muted"
            onClick={() => paginate(currentPage + 1)}
            aria-label="Next"
            style={{ cursor: 'pointer' }}
          >
            &raquo;
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;