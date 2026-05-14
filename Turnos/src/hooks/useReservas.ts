import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../database/database';
import { Reserva, Turno } from '../types';
import { useStorage } from './useStorage';

export function useReservas() {
  const { addReserva, updateReserva, getReservasByTurno } = useStorage();

  // Obtener todas las reservas activas con datos del turno asociado
  const reservasConTurno = useLiveQuery(async () => {
    const reservas = await db.reservas.where('estado').equals('activa').toArray();
    const turnosMap = new Map<number, Turno>();
    for (const reserva of reservas) {
      if (!turnosMap.has(reserva.turnoId)) {
        const turno = await db.turnos.get(reserva.turnoId);
        if (turno) turnosMap.set(reserva.turnoId, turno);
      }
    }
    return reservas.map(reserva => ({
      ...reserva,
      turno: turnosMap.get(reserva.turnoId)
    }));
  }, []);

  const verificarCupo = async (turnoId: number): Promise<boolean> => {
    const turno = await db.turnos.get(turnoId);
    if (!turno) return false;
    const reservasCount = await db.reservas.where({ turnoId, estado: 'activa' }).count();
    return reservasCount < turno.capacidadMaxima;
  };

  const crearReserva = async (reserva: Omit<Reserva, 'id' | 'fechaReserva' | 'estado'>) => {
    const tieneCupo = await verificarCupo(reserva.turnoId);
    if (!tieneCupo) {
      throw new Error('No hay cupo disponible para este turno');
    }
    
    const nuevaReserva: Omit<Reserva, 'id'> = {
      ...reserva,
      fechaReserva: new Date().toISOString(),
      estado: 'activa'
    };
    return await addReserva(nuevaReserva);
  };

  const cancelarReserva = async (id: number) => {
    const reserva = await db.reservas.get(id);
    if (!reserva) throw new Error('Reserva no encontrada');
    if (reserva.estado === 'cancelada') throw new Error('La reserva ya está cancelada');
    return await updateReserva(id, { estado: 'cancelada' });
  };

  return {
    reservasConTurno,
    crearReserva,
    cancelarReserva,
    verificarCupo
  };
}