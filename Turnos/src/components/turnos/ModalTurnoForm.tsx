import { useState, useEffect } from 'react';
import { Turno } from '../../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (turno: Omit<Turno, 'id'>) => void;
  initialData?: Turno;
}

export const ModalTurnoForm = ({ isOpen, onClose, onSave, initialData }: Props) => {
  const [fecha, setFecha] = useState('');
  const [horaInicio, setHoraInicio] = useState('');
  const [horaFin, setHoraFin] = useState('');
  const [capacidadMaxima, setCapacidadMaxima] = useState(1);

  useEffect(() => {
    if (initialData) {
      setFecha(initialData.fecha);
      setHoraInicio(initialData.horaInicio);
      setHoraFin(initialData.horaFin);
      setCapacidadMaxima(initialData.capacidadMaxima);
    } else {
      setFecha('');
      setHoraInicio('');
      setHoraFin('');
      setCapacidadMaxima(1);
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ fecha, horaInicio, horaFin, capacidadMaxima, estado: 'activo' });
  };

  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: 'white', padding: '2rem', borderRadius: '8px', minWidth: '400px' }}>
        <h3>{initialData ? 'Editar Turno' : 'Nuevo Turno'}</h3>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <label>Fecha</label>
            <input type="date" value={fecha} onChange={e => setFecha(e.target.value)} required style={{ width: '100%' }} />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label>Hora Inicio</label>
            <input type="time" value={horaInicio} onChange={e => setHoraInicio(e.target.value)} required style={{ width: '100%' }} />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label>Hora Fin</label>
            <input type="time" value={horaFin} onChange={e => setHoraFin(e.target.value)} required style={{ width: '100%' }} />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label>Capacidad Máxima</label>
            <input type="number" min="1" value={capacidadMaxima} onChange={e => setCapacidadMaxima(Number(e.target.value))} required style={{ width: '100%' }} />
          </div>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
            <button type="button" onClick={onClose}>Cancelar</button>
            <button type="submit">Guardar</button>
          </div>
        </form>
      </div>
    </div>
  );
};