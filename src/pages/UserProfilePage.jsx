import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const UserProfilePage = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="container py-5 animate__animated animate__fadeIn">
      <div className="card shadow-lg p-4 p-md-5 rounded-4" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 className="fw-bold mb-4 text-center">Perfil de Usuario</h2>
        {currentUser ? (
          <>
            <p className="lead">¡Bienvenido, <span className="fw-bold">{currentUser.name}</span>!</p>
            <p className="text-muted">Email: <span className="fw-semibold">{currentUser.email}</span></p>
            <hr />
            <button className="btn btn-danger btn-lg mt-3" onClick={handleLogout}>
              Cerrar Sesión
            </button>
          </>
        ) : (
          <p className="text-center text-muted">No has iniciado sesión.</p>
        )}
      </div>
    </div>
  );
};

export default UserProfilePage;