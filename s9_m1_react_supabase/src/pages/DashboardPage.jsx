import { useNavigate } from 'react-router-dom';
import { obtenerSesion, cerrarSesion } from '../services/authService';

export default function DashboardPage() {
  const navigate = useNavigate();
  const sesion = obtenerSesion();

  function handleLogout() {
    cerrarSesion();
    navigate('/');
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f5f6fa' }}>
      <nav style={{
        background: '#EC0000', padding: '0.8rem 2rem',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <img src="/logo.png" alt="Santander" style={{ height: 45 }} />
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span style={{ fontSize: '0.9rem', color: 'white' }}>{sesion?.usuario?.email}</span>
          <button onClick={handleLogout} style={{
            background: 'transparent', border: '1px solid white', color: 'white',
            padding: '0.4rem 1rem', borderRadius: 6, cursor: 'pointer'
          }}>
            Cerrar sesión
          </button>
        </div>
      </nav>

      <div style={{ padding: '2rem', maxWidth: 900, margin: '0 auto' }}>
        <h2 style={{ marginBottom: '1.5rem', color: '#2d3436' }}>Mi Panel</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem', marginBottom: '2rem'
        }}>
          {[
            { titulo: 'Cuenta Ahorros', valor: 'S/ 3,450.00', color: '#EC0000' },
            { titulo: 'Crédito activo', valor: 'S/ 8,000.00', color: '#2d3436' },
            { titulo: 'Próxima cuota', valor: '15/06/2026', color: '#e17055' },
          ].map((t) => (
            <div key={t.titulo} style={{
              background: 'white', borderRadius: 10,
              padding: '1.5rem', boxShadow: '0 2px 10px rgba(0,0,0,0.07)',
              borderLeft: `4px solid ${t.color}`
            }}>
              <p style={{ fontSize: '0.85rem', color: '#636e72', marginBottom: '0.4rem' }}>{t.titulo}</p>
              <p style={{ fontSize: '1.4rem', fontWeight: 700, color: t.color }}>{t.valor}</p>
            </div>
          ))}
        </div>

        <h3 style={{ marginBottom: '1rem', color: '#2d3436' }}>Mis servicios</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '1rem'
        }}>
          {[
            { label: 'Ahorros', ruta: '/ahorros' },
            { label: 'Créditos', ruta: '/creditos' },
            { label: 'Transferencias', ruta: '/transferencias' },
            { label: 'Perfil', ruta: '/perfil' },
          ].map((m) => (
            <button key={m.label} onClick={() => navigate(m.ruta)}
              style={{
                background: 'white', border: '2px solid #EC0000',
                borderRadius: 10, padding: '1.2rem',
                color: '#EC0000', fontWeight: 600, fontSize: '1rem',
                cursor: 'pointer'
              }}>
              {m.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}