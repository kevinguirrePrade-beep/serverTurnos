import { db } from '../database/database';
import { Turno, Reserva, Usuario } from '../types';

export function useStorage() {
  // Turnos
  const getTurnos = async () => {
    return await db.turnos.toArray();
  };

  const addTurno = async (turno: Omit<Turno, 'id'>) => {
    return await db.turnos.add(turno);
  };

  const updateTurno = async (id: number, turno: Partial<Turno>) => {
    return await db.turnos.update(id, turno);
  };

  const deleteTurno = async (id: number) => {
    return await db.turnos.delete(id);
  };

  // Reservas
  const getReservas = async () => {
    return await db.reservas.toArray();
  };

  const getReservasByTurno = async (turnoId: number) => {
    return await db.reservas.where('turnoId').equals(turnoId).toArray();
  };

  const addReserva = async (reserva: Omit<Reserva, 'id'>) => {
    return await db.reservas.add(reserva);
  };

  const updateReserva = async (id: number, changes: Partial<Reserva>) => {
    return await db.reservas.update(id, changes);
  };

  const deleteReserva = async (id: number) => {
    return await db.reservas.delete(id);
  };

  // Usuarios
  const getUsuarioByEmail = async (email: string) => {
    return await db.usuarios.where('email').equals(email).first();
  };

  return {
    getTurnos,
    addTurno,
    updateTurno,
    deleteTurno,
    getReservas,
    getReservasByTurno,
    addReserva,
    updateReserva,
    deleteReserva,
    getUsuarioByEmail
  };
}