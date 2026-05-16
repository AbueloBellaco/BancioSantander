import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function LandingPage() {
  const navigate = useNavigate();
  const [hover1, setHover1] = useState(false);
  const [hover2, setHover2] = useState(false);

  return (
    <div style={{ minHeight: '100vh', background: '#f0f0f0' }}>
      {/* Navbar */}
      <nav style={{
        background: '#EC0000', padding: '0.8rem 2rem',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <img src="/logo.png" alt="Santander" style={{ height: 45 }} />
        <button onClick={() => navigate('/login')} style={{
          background: 'white', color: '#EC0000', border: 'none',
          padding: '0.5rem 1.5rem', borderRadius: 25, fontWeight: 700,
          fontSize: '0.9rem', cursor: 'pointer'
        }}>
          Banca por Internet
        </button>
      </nav>

      {/* Línea blanca separadora */}
      <div style={{ height: '8px', background: 'white' }} />

      {/* Tarjetas */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: '2rem', maxWidth: 1100, margin: '2rem auto', padding: '0 2rem'
      }}>
        {/* Tarjeta 1 */}
        <div
          onMouseEnter={() => setHover1(true)}
          onMouseLeave={() => setHover1(false)}
          style={{
            background: 'white', borderRadius: 12, overflow: 'hidden',
            boxShadow: hover1 ? '0 12px 40px rgba(0,0,0,0.2)' : '0 4px 15px rgba(0,0,0,0.1)',
            transform: hover1 ? 'translateY(-6px)' : 'translateY(0)',
            transition: 'all 0.3s ease', cursor: 'pointer'
          }}
          onClick={() => navigate('/login')}
        >
          <img src="/auto.jpg" alt="Crédito Vehicular"
            style={{ width: '100%', height: 240, objectFit: 'cover' }} />
          <div style={{ padding: '1.5rem', textAlign: 'center' }}>
            <h2 style={{ color: '#2d3436', marginBottom: '0.5rem' }}>Crédito Vehicular</h2>
            <p style={{ color: '#636e72', marginBottom: '1.5rem' }}>Todo sobre tu crédito vehicular.</p>
            <button style={{
              background: '#EC0000', color: 'white', border: 'none',
              padding: '0.75rem 2.5rem', borderRadius: 25,
              fontWeight: 700, fontSize: '1rem', cursor: 'pointer'
            }}>
              Ingresar
            </button>
          </div>
        </div>

        {/* Tarjeta 2 */}
        <div
          onMouseEnter={() => setHover2(true)}
          onMouseLeave={() => setHover2(false)}
          style={{
            background: 'white', borderRadius: 12, overflow: 'hidden',
            boxShadow: hover2 ? '0 12px 40px rgba(0,0,0,0.2)' : '0 4px 15px rgba(0,0,0,0.1)',
            transform: hover2 ? 'translateY(-6px)' : 'translateY(0)',
            transition: 'all 0.3s ease', cursor: 'pointer'
          }}
          onClick={() => navigate('/login')}
        >
          <img src="/financiera.jpg" alt="Soluciones Financieras"
            style={{ width: '100%', height: 240, objectFit: 'cover' }} />
          <div style={{ padding: '1.5rem', textAlign: 'center' }}>
            <h2 style={{ color: '#2d3436', marginBottom: '0.5rem' }}>Soluciones Financieras</h2>
            <p style={{ color: '#636e72', marginBottom: '1.5rem' }}>
              Crédito Personal, Tarjeta de Crédito, Seguros, Depósitos, Cuenta de Ahorros y más.
            </p>
            <button style={{
              background: '#EC0000', color: 'white', border: 'none',
              padding: '0.75rem 2.5rem', borderRadius: 25,
              fontWeight: 700, fontSize: '1rem', cursor: 'pointer'
            }}>
              Ingresar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}