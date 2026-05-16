import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, guardarSesion } from '../services/authService';

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!email || !password) { setError('Completa todos los campos'); return; }
    setCargando(true);
    try {
      const data = await login(email, password);
      guardarSesion(data.token, data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Credenciales incorrectas');
    } finally {
      setCargando(false);
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#f5f6fa' }}>
      {/* Navbar */}
      <nav style={{ background: '#EC0000', padding: '1rem 2rem', cursor: 'pointer' }}
        onClick={() => navigate('/')}>
        <strong style={{ color: 'white' }}>Santander Consumer Bank</strong>
      </nav>

      {/* Formulario */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        <div style={{
          background: 'white', borderRadius: 12,
          padding: '2.5rem', width: '100%', maxWidth: 400,
          boxShadow: '0 4px 24px rgba(0,0,0,0.1)'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <div style={{
              width: 60, height: 60, background: '#EC0000',
              borderRadius: '50%', margin: '0 auto 1rem',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <span style={{ color: 'white', fontSize: '1.5rem', fontWeight: 'bold' }}>S</span>
            </div>
            <h2 style={{ color: '#EC0000' }}>Banca por Internet</h2>
          </div>

          <form onSubmit={handleSubmit}>
            <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Correo</label>
            <input
              type="email" value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tucorreo@ejemplo.com"
              style={{
                display: 'block', width: '100%', padding: '0.7rem',
                margin: '0.4rem 0 1rem', border: '1.5px solid #dfe6e9',
                borderRadius: 6, fontSize: '1rem'
              }}
            />
            <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Contraseña</label>
            <input
              type="password" value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{
                display: 'block', width: '100%', padding: '0.7rem',
                margin: '0.4rem 0 1.5rem', border: '1.5px solid #dfe6e9',
                borderRadius: 6, fontSize: '1rem'
              }}
            />
            {error && <p className="error-msg">{error}</p>}
            <button
              type="submit"
              className="btn btn-primary"
              disabled={cargando}
              style={{ width: '100%', marginTop: '1rem', opacity: cargando ? 0.7 : 1 }}
            >
              {cargando ? 'Verificando...' : 'Ingresar'}
            </button>
            <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.9rem', color: '#636e72' }}>
              ¿No tienes cuenta?{' '}
              <span style={{ color: '#EC0000', cursor: 'pointer', fontWeight: 600 }}
                onClick={() => navigate('/registro')}>
                Regístrate
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}