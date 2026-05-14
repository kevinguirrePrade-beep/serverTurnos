import { Request, Response } from 'express';
import { readDB, writeDB } from '../utils/fileDb';

export const getReservas = async (req: Request, res: Response) => {
  const db = await readDB();
  // Opcional: poblar con datos del turno
  const reservasConTurno = db.reservas.map(reserva => {
    const turno = db.turnos.find(t => t.id === reserva.turnoId);
    return { ...reserva, turno };
  });
  res.json(reservasConTurno);
};

export const createReserva = async (req: Request, res: Response) => {
  const db = await readDB();
  const nuevoId = db.reservas.length > 0 ? Math.max(...db.reservas.map(r => r.id)) + 1 : 1;
  const nuevaReserva = {
    id: nuevoId,
    ...req.body,
    fechaReserva: new Date().toISOString(),
    estado: 'activa'
  };
  db.reservas.push(nuevaReserva);
  await writeDB(db);
  res.status(201).json(nuevaReserva);
};

export const cancelReserva = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const db = await readDB();
  const reserva = db.reservas.find(r => r.id === id);
  if (!reserva) {
    res.status(404).json({ error: 'Reserva no encontrada' });
    return;
  }
  if (reserva.estado === 'cancelada') {
    res.status(400).json({ error: 'La reserva ya estaba cancelada' });
    return;
  }
  reserva.estado = 'cancelada';
  await writeDB(db);
  res.json(reserva);
};