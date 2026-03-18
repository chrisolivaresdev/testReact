import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { api } from '../services/api';

export const ForgotPassword: React.FC = () => {
  const [correo, setCorreo] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!correo) {
      setError('Por favor ingresa tu correo electrónico.');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await api.post('/auth/recuperar-contrasena', { correo });
      setSuccess(true);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al solicitar el restablecimiento. Verifica el correo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <Link to="/login" className="link" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
          <ArrowLeft size={16} /> Volver a login
        </Link>
        
        <h2>Recuperar Contraseña</h2>
        <p className="subtitle">
          Ingresa el correo asociado a tu cuenta y te enviaremos las instrucciones para restablecer tu contraseña.
        </p>

        {success ? (
          <div>
            <div className="success-message">
              <CheckCircle size={24} style={{ margin: '0 auto 0.5rem' }} />
              <div>Hemos enviado un enlace de recuperación a <strong>{correo}</strong>.</div>
            </div>
          </div>
        ) : (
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

            {error && (
              <div className="error-message" style={{ marginBottom: '1.25rem' }}>
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            <button className="primary" type="submit" style={{ width: '100%' }} disabled={loading}>
              {loading ? <div className="loader" /> : <Send size={20} />}
              Enviar enlace de recuperación
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
