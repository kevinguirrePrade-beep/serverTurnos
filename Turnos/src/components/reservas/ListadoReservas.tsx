import { useReservas } from '../../hooks/useReservas';

export const ListadoReservas = () => {
  const { reservasConTurno, cancelarReserva } = useReservas();

  const handleCancel = async (id: number) => {
    if (confirm('¿Cancelar esta reserva?')) {
      await cancelarReserva(id);
    }
  };

  return (
    <div>
      <h2>Listado de Reservas Activas</h2>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
          <colgroup>
            <col style={{ width: '18%' }} /> {/* Cliente */}
            <col style={{ width: '15%' }} /> {/* Carnet */}
            <col style={{ width: '15%' }} /> {/* Fecha Turno */}
            <col style={{ width: '17%' }} /> {/* Horario */}
            <col style={{ width: '20%' }} /> {/* Fecha Reserva */}
            <col style={{ width: '15%' }} /> {/* Acciones */}
          </colgroup>
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2' }}>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #ddd' }}>Cliente</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #ddd' }}>Carnet</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #ddd' }}>Fecha Turno</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #ddd' }}>Horario</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #ddd' }}>Fecha Reserva</th>
              <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #ddd' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {reservasConTurno?.map(reserva => (
              <tr key={reserva.id} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px 12px', textAlign: 'left' }}>{reserva.nombreCliente}</td>
                <td style={{ padding: '10px 12px', textAlign: 'left' }}>{reserva.carnetIdentidad}</td>
                <td style={{ padding: '10px 12px', textAlign: 'left' }}>{reserva.turno?.fecha || 'N/D'}</td>
                <td style={{ padding: '10px 12px', textAlign: 'left' }}>
                  {reserva.turno?.horaInicio} - {reserva.turno?.horaFin}
                </td>
                <td style={{ padding: '10px 12px', textAlign: 'left' }}>
                  {new Date(reserva.fechaReserva).toLocaleString()}
                </td>
                <td style={{ padding: '10px 12px', textAlign: 'center' }}>
                  <button onClick={() => handleCancel(reserva.id!)}>Cancelar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};