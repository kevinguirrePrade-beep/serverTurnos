import Dexie, { Table } from 'dexie';
import { Turno, Reserva, Usuario } from '../types';

export class TurnosDB extends Dexie {
  turnos!: Table<Turno, number>;
  reservas!: Table<Reserva, number>;
  usuarios!: Table<Usuario, number>;

constructor() {
    super('TurnosDB');
    this.version(1).stores({
      turnos: '++id, fecha, horaInicio, horaFin, estado',
      reservas: '++id, turnoId, estado, carnetIdentidad',
      usuarios: '++id, email'
    });
  }
}

export const db = new TurnosDB();

// Inicializar datos por defecto (admin y turnos de ejemplo)
export async function initializeDefaultData() {
  const adminCount = await db.usuarios.count();
  if (adminCount === 0) {
    await db.usuarios.add({
      email: 'admin@turnos.com',
      password: 'admin123',
      rol: 'admin'
    });
  }

  const turnosCount = await db.turnos.count();
  if (turnosCount === 0) {
    const today = new Date().toISOString().split('T')[0];
    await db.turnos.bulkAdd([
      { fecha: today, horaInicio: '09:00', horaFin: '10:00', capacidadMaxima: 5, estado: 'activo' },
      { fecha: today, horaInicio: '10:00', horaFin: '11:00', capacidadMaxima: 3, estado: 'activo' },
      { fecha: today, horaInicio: '11:00', horaFin: '12:00', capacidadMaxima: 4, estado: 'activo' }
    ]);
  }
}