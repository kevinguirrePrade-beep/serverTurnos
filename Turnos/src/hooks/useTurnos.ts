import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../database/database';
import { Turno, TurnoConCupo } from '../types';
import { useStorage } from './useStorage';

export function useTurnos() {
  const { addTurno, updateTurno, deleteTurno, getReservasByTurno } = useStorage();

  // Obtener turnos con cupo restante (reactivo)
  const turnosConCupo = useLiveQuery(async () => {
    const turnos = await db.turnos.toArray();
    const reservasActivas = await db.reservas.where('estado').equals('activa').toArray();
    
    const turnosConCupo: TurnoConCupo[] = turnos.map(turno => {
      const reservasCount = reservasActivas.filter(r => r.turnoId === turno.id).length;
      return {
        ...turno,
        cupoRestante: Math.max(0, turno.capacidadMaxima - reservasCount)
      };
    });
    return turnosConCupo;
  }, []);

  // Validar solapamiento de horarios
  const existeSolapamiento = async (
    fecha: string,
    horaInicio: string,
    horaFin: string,
    excludeId?: number
  ): Promise<boolean> => {
    const turnos = await db.turnos.where('fecha').equals(fecha).toArray();
    return turnos.some(turno => {
      if (excludeId && turno.id === excludeId) return false;
      const inicioExistente = turno.horaInicio;
      const finExistente = turno.horaFin;
      return (horaInicio < finExistente && horaFin > inicioExistente);
    });
  };

  const crearTurno = async (turno: Omit<Turno, 'id'>) => {
    const solapa = await existeSolapamiento(turno.fecha, turno.horaInicio, turno.horaFin);
    if (solapa) {
      throw new Error('El turno se solapa con otro existente en la misma fecha');
    }
    return await addTurno(turno);
  };

  const editarTurno = async (id: number, turno: Partial<Turno>) => {
    const existing = await db.turnos.get(id);
    if (!existing) throw new Error('Turno no encontrado');
    
    const nuevaFecha = turno.fecha ?? existing.fecha;
    const nuevaHoraInicio = turno.horaInicio ?? existing.horaInicio;
    const nuevaHoraFin = turno.horaFin ?? existing.horaFin;
    
    const solapa = await existeSolapamiento(nuevaFecha, nuevaHoraInicio, nuevaHoraFin, id);
    if (solapa) {
      throw new Error('El turno se solapa con otro existente en la misma fecha');
    }
    return await updateTurno(id, turno);
  };

  const eliminarTurno = async (id: number) => {
    const reservasActivas = await db.reservas.where({ turnoId: id, estado: 'activa' }).count();
    if (reservasActivas > 0) {
      throw new Error('No se puede eliminar un turno con reservas activas');
    }
    return await deleteTurno(id);
  };

  return {
    turnosConCupo,
    crearTurno,
    editarTurno,
    eliminarTurno
  };
}