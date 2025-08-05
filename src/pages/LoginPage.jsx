import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../utils/auth';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await loginUser(email, password);
      login(user); // Llama a la función de login del contexto
      toast.success('¡Has iniciado sesión con éxito!', { position: 'top-center' });
      navigate('/');
    } catch (error) {
      toast.error(error.message, { position: 'top-center' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center py-5 animate__animated animate__fadeIn">
      <div className="card shadow-lg p-4 p-md-5 rounded-4" style={{ maxWidth: '500px', width: '100%' }}>
        <h2 className="fw-bold mb-4 text-center">Iniciar Sesión</h2>
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input 
              type="email" 
              className="form-control" 
              id="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>
          <div className="mb-4">
            <label htmlFor="password" className="form-label">Contraseña</label>
            <input 
              type="password" 
              className="form-control" 
              id="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>
          <button 
            type="submit" 
            className="btn btn-primary btn-lg w-100" 
            disabled={loading}
          >
            {loading ? 'Cargando...' : 'Iniciar Sesión'}
          </button>
        </form>
        <p className="text-center text-muted mt-3 mb-0">
          ¿No tienes una cuenta? <Link to="/signup" className="text-decoration-none">Regístrate aquí</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;