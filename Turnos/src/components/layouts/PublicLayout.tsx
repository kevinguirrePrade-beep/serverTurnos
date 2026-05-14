import { Outlet } from 'react-router-dom';

export const PublicLayout = () => {
  return (
    <div className="public-layout">
      <header style={{ padding: '1rem', background: '#f0f0f0', textAlign: 'center' }}>
        <h1>Sistema de Gestión de Turnos</h1>
      </header>
      <main style={{ padding: '2rem' }}>
        <Outlet />
      </main>
    </div>
  );
};