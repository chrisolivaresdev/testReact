import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Activity, ExternalLink, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { healthApi } from '../services/api';

interface HealthData {
  ok: boolean;
  version: string;
  env: string;
}

export const Dashboard: React.FC = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [healthData, setHealthData] = useState<HealthData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const checkConnection = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await healthApi.get<HealthData>('/health');
      setHealthData(response.data);
    } catch (err) {
      setError('Error al conectar con el servidor.');
      setHealthData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="navbar-brand">
          <ShieldCheck color="var(--primary)" size={28} />
          <span>App Dashboard</span>
        </div>
        <button className="secondary" onClick={handleLogout}>
          <LogOut size={18} />
          Cerrar Sesión
        </button>
      </nav>
      
      <main className="main-content">
        <div className="welcome-card">
          <h1>Bienvenido</h1>
          <p>Has iniciado sesión correctamente. Aquí podrás gestionar tu cuenta.</p>
          
          <button className="primary" onClick={checkConnection} disabled={loading}>
            {loading ? <div className="loader" /> : <Activity size={20} />}
            Probar Conexión
          </button>

          {error && (
            <div className="connection-card" style={{ borderColor: 'var(--error)' }}>
              <div className="error-message">{error}</div>
            </div>
          )}

          {healthData && (
            <div className="connection-card">
              <div className="connection-status">
                <span className="status-badge">
                  <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--success)' }} />
                  Conexión Exitosa
                </span>
                <div style={{ marginTop: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                  Versión: {healthData.version} | Entorno: {healthData.env}
                </div>
              </div>
              <ExternalLink color="var(--text-secondary)" size={20} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
