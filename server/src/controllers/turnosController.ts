import { Request, Response } from 'express';
import { readDB, writeDB } from '../utils/fileDb';

export const getTurnos = async (req: Request, res: Response) => {
  const db = await readDB();
  res.json(db.turnos);
};

export const createTurno = async (req: Request, res: Response) => {
  const db = await readDB();
  const nuevoId = db.turnos.length > 0 ? Math.max(...db.turnos.map(t => t.id)) + 1 : 1;
  const nuevoTurno = { id: nuevoId, ...req.body, estado: 'activo' };
  db.turnos.push(nuevoTurno);
  await writeDB(db);
  res.status(201).json(nuevoTurno);
};

export const updateTurno = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const db = await readDB();
  const index = db.turnos.findIndex(t => t.id === id);
  if (index === -1) {
    res.status(404).json({ error: 'Turno no encontrado' });
    return;
  }
  db.turnos[index] = { ...db.turnos[index], ...req.body, id };
  await writeDB(db);
  res.json(db.turnos[index]);
};

export const deleteTurno = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const db = await readDB();
  // Verificar si tiene reservas activas
  const tieneReservas = db.reservas.some(r => r.turnoId === id && r.estado === 'activa');
  if (tieneReservas) {
    res.status(409).json({ error: 'No se puede eliminar turno con reservas activas' });
    return;
  }
  const nuevoTurnos = db.turnos.filter(t => t.id !== id);
  if (nuevoTurnos.length === db.turnos.length) {
    res.status(404).json({ error: 'Turno no encontrado' });
    return;
  }
  db.turnos = nuevoTurnos;
  await writeDB(db);
  res.status(204).send();
};