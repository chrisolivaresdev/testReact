import React, { useState } from 'react';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import { Mail, Lock, LogIn, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export const Login: React.FC = () => {
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!correo || !contrasena) {
      setError('Por favor completa todos los campos.');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const { data } = await api.post('/auth/login', { correo, contrasena });
      
      const accessToken = data.token || data.access_token || data;
      const refreshToken = data.refresh_token || data.refreshToken || accessToken;
      
      login(accessToken, refreshToken);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al iniciar sesión. Verifica tus credenciales.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Bienvenido de Nuevo</h2>
        <p className="subtitle">Inicia sesión para continuar</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Correo Electrónico</label>
            <div style={{ position: 'relative' }}>
              <input
                type="email"
                placeholder="tu@correo.com"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                disabled={loading}
              />
              <Mail 
                size={20} 
                style={{ position: 'absolute', right: 12, top: 14, color: 'var(--text-secondary)' }} 
              />
            </div>
          </div>

          <div className="form-group">
            <label>Contraseña</label>
            <div style={{ position: 'relative' }}>
              <input
                type="password"
                placeholder="••••••••"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                disabled={loading}
              />
              <Lock 
                size={20} 
                style={{ position: 'absolute', right: 12, top: 14, color: 'var(--text-secondary)' }} 
              />
            </div>
          </div>

          {error && (
            <div className="error-message">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          <div className="auth-links">
            <Link to="/recuperar-contrasena" className="link" style={{ display: 'block', textAlign: 'right', marginBottom: '1.25rem' }}>
              ¿Olvidaste tu contraseña?
            </Link>
          </div>

          <button className="primary" type="submit" style={{ width: '100%' }} disabled={loading}>
            {loading ? <div className="loader" /> : <LogIn size={20} />}
            Iniciar Sesión
          </button>
        </form>
      </div>
    </div>
  );
};
