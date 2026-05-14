import { useState } from 'react';
import { useTurnos } from '../../hooks/useTurnos';
import { Turno } from '../../types';
import { ModalTurnoForm } from './ModalTurnoForm';

export const CRUDTurnos = () => {
  const { turnosConCupo, crearTurno, editarTurno, eliminarTurno } = useTurnos();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTurno, setEditingTurno] = useState<Turno | null>(null);
  const [error, setError] = useState('');

  const handleDelete = async (id: number) => {
    if (confirm('¿Eliminar este turno? Se eliminarán también las reservas asociadas.')) {
      try {
        await eliminarTurno(id);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error al eliminar');
        setTimeout(() => setError(''), 3000);
      }
    }
  };

  const handleSave = async (turno: Omit<Turno, 'id'>) => {
    try {
      if (editingTurno?.id) {
        await editarTurno(editingTurno.id, turno);
      } else {
        await crearTurno(turno);
      }
      setModalOpen(false);
      setEditingTurno(null);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Error al guardar');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Administración de Turnos</h2>
        <button onClick={() => { setEditingTurno(null); setModalOpen(true); }}>+ Nuevo Turno</button>
      </div>
      {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
      
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
          <colgroup>
            <col style={{ width: '18%' }} /> {/* Fecha */}
            <col style={{ width: '22%' }} /> {/* Horario */}
            <col style={{ width: '15%' }} /> {/* Capacidad */}
            <col style={{ width: '20%' }} /> {/* Cupo Restante */}
            <col style={{ width: '25%' }} /> {/* Acciones */}
          </colgroup>
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2' }}>
              <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #ddd' }}>Fecha</th>
              <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #ddd' }}>Horario</th>
              <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #ddd' }}>Capacidad</th>
              <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #ddd' }}>Cupo Restante</th>
              <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #ddd' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {turnosConCupo?.map(turno => (
              <tr key={turno.id} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px 12px', textAlign: 'center' }}>{turno.fecha}</td>
                <td style={{ padding: '10px 12px', textAlign: 'center' }}>{turno.horaInicio} - {turno.horaFin}</td>
                <td style={{ padding: '10px 12px', textAlign: 'center' }}>{turno.capacidadMaxima}</td>
                <td style={{ padding: '10px 12px', textAlign: 'center' }}>{turno.cupoRestante}</td>
                <td style={{ padding: '10px 12px', textAlign: 'center' }}>
                  <button 
                    onClick={() => { setEditingTurno(turno); setModalOpen(true); }}
                    style={{ marginRight: '0.5rem' }}
                  >
                    Editar
                  </button>
                  <button onClick={() => handleDelete(turno.id!)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ModalTurnoForm
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setEditingTurno(null); }}
        onSave={handleSave}
        initialData={editingTurno || undefined}
      />
    </div>
  );
};