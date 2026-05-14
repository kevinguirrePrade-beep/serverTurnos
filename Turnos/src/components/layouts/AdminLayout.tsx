import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export const AdminLayout = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="admin-layout">
      <nav style={{ background: '#333', color: 'white', padding: '1rem' }}>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Link to="/admin/turnos" style={{ color: 'white' }}>Gestión de Turnos</Link>
          <Link to="/admin/reservas" style={{ color: 'white' }}>Listado de Reservas</Link>
          <button onClick={handleLogout} style={{ marginLeft: 'auto' }}>Cerrar Sesión</button>
        </div>
      </nav>
      <main style={{ padding: '2rem' }}>
        <Outlet />
      </main>
    </div>
  );
};