import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { PublicLayout } from './components/layouts/PublicLayout';
import { AdminLayout } from './components/layouts/AdminLayout';
import { TurnosDisponibles } from './components/turnos/TurnosDisponibles';
import { Login } from './components/auth/Login';
import { CRUDTurnos } from './components/turnos/CRUDTurnos';
import { ListadoReservas } from './components/reservas/ListadoReservas';
import { useEffect } from 'react';
import { initializeDefaultData } from './database/database';

function App() {
  useEffect(() => {
    initializeDefaultData();
  }, []);

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<TurnosDisponibles />} />
            <Route path="/login" element={<Login />} />
          </Route>
          <Route element={<ProtectedRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="/admin/turnos" replace />} />
              <Route path="turnos" element={<CRUDTurnos />} />
              <Route path="reservas" element={<ListadoReservas />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;