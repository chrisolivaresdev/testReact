import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, useParams, Link } from 'react-router-dom';
import { Lock, Check, Save, AlertCircle } from 'lucide-react';
import { api } from '../services/api';

export const ResetPassword: React.FC = () => {
  const [nuevaContrasena, setNuevaContrasena] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [searchParams] = useSearchParams();
  const { urlToken } = useParams<{ urlToken?: string }>();
  
  const navigate = useNavigate();

  const token = searchParams.get('token') || urlToken;

  useEffect(() => {
    if (!token) {
      setError('Token inválido o expirado. Por favor solicita uno nuevo.');
    }
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nuevaContrasena) {
      setError('Debes ingresar una contraseña.');
      return;
    }

    if (!token) {
      setError('Token no válido.');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await api.post('/auth/restablecer-contrasena', { token, nueva_contrasena: nuevaContrasena });
      setSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Hubo un error al restablecer tu contraseña.');
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h2>Enlace Inválido</h2>
          <p className="subtitle">No se encontró el token de seguridad.</p>
          <Link to="/login" className="link" style={{ display: 'block', textAlign: 'center' }}>
            Ir al Inicio de Sesión
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Nueva Contraseña</h2>
        <p className="subtitle">Crea una nueva contraseña segura para tu cuenta.</p>

        {success ? (
          <div>
            <div className="success-message">
              <Check size={24} style={{ margin: '0 auto 0.5rem' }} />
              <div>Tu contraseña ha sido actualizada con éxito. Serás redirigido al inicio...</div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Nueva Contraseña</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={nuevaContrasena}
                  onChange={(e) => setNuevaContrasena(e.target.value)}
                  disabled={loading}
                />
                <Lock 
                  size={20} 
                  style={{ position: 'absolute', right: 12, top: 14, color: 'var(--text-secondary)' }} 
                />
              </div>
            </div>

            {error && (
              <div className="error-message" style={{ marginBottom: '1.25rem' }}>
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            <button className="primary" type="submit" style={{ width: '100%' }} disabled={loading}>
              {loading ? <div className="loader" /> : <Save size={20} />}
              Guardar Contraseña
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
