import { useState } from 'react';
import { useTurnos } from '../../hooks/useTurnos';
import { useReservas } from '../../hooks/useReservas';
import { Link } from 'react-router-dom';

export const TurnosDisponibles = () => {
  const { turnosConCupo } = useTurnos();
  const { crearReserva } = useReservas();
  const [selectedTurnoId, setSelectedTurnoId] = useState<number | null>(null);
  const [nombre, setNombre] = useState('');
  const [carnet, setCarnet] = useState('');
  const [message, setMessage] = useState('');

  const handleReserva = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTurnoId) return;
    try {
      await crearReserva({
        turnoId: selectedTurnoId,
        nombreCliente: nombre,
        carnetIdentidad: carnet
      });
      setMessage('¡Reserva exitosa!');
      setNombre('');
      setCarnet('');
      setSelectedTurnoId(null);
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Error al reservar');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
        <Link to="/login">
          <button>Admin Login</button>
        </Link>
      </div>
      <h2>Turnos Disponibles</h2>
      {message && <div style={{ padding: '0.5rem', background: '#d4edda', marginBottom: '1rem' }}>{message}</div>}
      <div style={{ display: 'grid', gap: '1rem' }}>
        {turnosConCupo?.map(turno => (
          <div key={turno.id} style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px' }}>
            <p><strong>Fecha:</strong> {turno.fecha}</p>
            <p><strong>Horario:</strong> {turno.horaInicio} - {turno.horaFin}</p>
            <p><strong>Cupo restante:</strong> {turno.cupoRestante} / {turno.capacidadMaxima}</p>
            <button 
              onClick={() => setSelectedTurnoId(turno.id!)}
              disabled={turno.cupoRestante === 0}
            >
              Reservar
            </button>
          </div>
        ))}
      </div>

      {selectedTurnoId && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: 'white', padding: '2rem', borderRadius: '8px', minWidth: '300px' }}>
            <h3>Completar reserva</h3>
            <form onSubmit={handleReserva}>
              <input
                type="text"
                placeholder="Nombre completo"
                value={nombre}
                onChange={e => setNombre(e.target.value)}
                required
                style={{ width: '100%', marginBottom: '1rem', padding: '0.5rem' }}
              />
              <input
                type="text"
                placeholder="Carnet de identidad"
                value={carnet}
                onChange={e => setCarnet(e.target.value)}
                required
                style={{ width: '100%', marginBottom: '1rem', padding: '0.5rem' }}
              />
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <button type="button" onClick={() => setSelectedTurnoId(null)}>Cancelar</button>
                <button type="submit">Confirmar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};