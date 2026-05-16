import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registro } from '../services/authService';

export default function RegistroPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!email || !password || !confirmar) { setError('Completa todos los campos'); return; }
    if (password !== confirmar) { setError('Las contraseñas no coinciden'); return; }
    if (password.length < 6) { setError('La contraseña debe tener al menos 6 caracteres'); return; }
    setCargando(true);
    try {
      await registro(email, password);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Error al registrarse');
    } finally {
      setCargando(false);
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#f5f6fa' }}>
      <nav style={{ background: '#EC0000', padding: '1rem 2rem', cursor: 'pointer' }}
        onClick={() => navigate('/')}>
        <strong style={{ color: 'white' }}>Santander Consumer Bank</strong>
      </nav>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        <div style={{
          background: 'white', borderRadius: 12, padding: '2.5rem',
          width: '100%', maxWidth: 400, boxShadow: '0 4px 24px rgba(0,0,0,0.1)'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <div style={{
              width: 60, height: 60, background: '#EC0000', borderRadius: '50%',
              margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <span style={{ color: 'white', fontSize: '1.5rem', fontWeight: 'bold' }}>S</span>
            </div>
            <h2 style={{ color: '#EC0000' }}>Crear cuenta</h2>
          </div>
          <form onSubmit={handleSubmit}>
            <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Correo</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="tucorreo@ejemplo.com"
              style={{ display: 'block', width: '100%', padding: '0.7rem', margin: '0.4rem 0 1rem', border: '1.5px solid #dfe6e9', borderRadius: 6, fontSize: '1rem' }} />
            <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Contraseña</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{ display: 'block', width: '100%', padding: '0.7rem', margin: '0.4rem 0 1rem', border: '1.5px solid #dfe6e9', borderRadius: 6, fontSize: '1rem' }} />
            <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Confirmar contraseña</label>
            <input type="password" value={confirmar} onChange={(e) => setConfirmar(e.target.value)}
              placeholder="••••••••"
              style={{ display: 'block', width: '100%', padding: '0.7rem', margin: '0.4rem 0 1.5rem', border: '1.5px solid #dfe6e9', borderRadius: 6, fontSize: '1rem' }} />
            {error && <p className="error-msg">{error}</p>}
            <button type="submit" className="btn btn-primary" disabled={cargando}
              style={{ width: '100%', marginTop: '1rem', opacity: cargando ? 0.7 : 1 }}>
              {cargando ? 'Registrando...' : 'Crear cuenta'}
            </button>
            <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.9rem', color: '#636e72' }}>
              ¿Ya tienes cuenta?{' '}
              <span style={{ color: '#EC0000', cursor: 'pointer', fontWeight: 600 }}
                onClick={() => navigate('/login')}>
                Inicia sesión
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}