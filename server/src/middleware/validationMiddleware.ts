import { Request, Response, NextFunction } from 'express';
import { readDB } from '../utils/fileDb';

export const validateTurno = (req: Request, res: Response, next: NextFunction) => {
  const { fecha, horaInicio, horaFin, capacidadMaxima } = req.body;
  if (!fecha || !horaInicio || !horaFin || capacidadMaxima === undefined) {
    res.status(400).json({ error: 'Faltan campos obligatorios' });
    return;
  }
  if (capacidadMaxima < 1) {
    res.status(400).json({ error: 'La capacidad debe ser al menos 1' });
    return;
  }
  // Validar formato hora
  const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
  if (!timeRegex.test(horaInicio) || !timeRegex.test(horaFin)) {
    res.status(400).json({ error: 'Formato de hora inválido (HH:MM)' });
    return;
  }
  if (horaInicio >= horaFin) {
    res.status(400).json({ error: 'La hora de inicio debe ser menor que la hora de fin' });
    return;
  }
  next();
};

export const validateReserva = (req: Request, res: Response, next: NextFunction) => {
  const { turnoId, nombreCliente, carnetIdentidad } = req.body;
  if (!turnoId || !nombreCliente || !carnetIdentidad) {
    res.status(400).json({ error: 'Faltan campos obligatorios' });
    return;
  }
  if (typeof turnoId !== 'number') {
    res.status(400).json({ error: 'turnoId debe ser numérico' });
    return;
  }
  next();
};

// Middleware para verificar solapamiento de turnos (usado en creación/edición)
export const checkOverlap = async (req: Request, res: Response, next: NextFunction) => {
  const { fecha, horaInicio, horaFin } = req.body;
  const id = req.params.id ? parseInt(req.params.id) : undefined;
  const db = await readDB();
  const conflict = db.turnos.some(turno => {
    if (id && turno.id === id) return false;
    if (turno.fecha !== fecha) return false;
    return (horaInicio < turno.horaFin && horaFin > turno.horaInicio);
  });
  if (conflict) {
    res.status(409).json({ error: 'El turno se solapa con otro existente' });
    return;
  }
  next();
};

// Verificar cupo disponible para reserva
export const checkCupo = async (req: Request, res: Response, next: NextFunction) => {
  const { turnoId } = req.body;
  const db = await readDB();
  const turno = db.turnos.find(t => t.id === turnoId);
  if (!turno) {
    res.status(404).json({ error: 'Turno no encontrado' });
    return;
  }
  const reservasActivas = db.reservas.filter(r => r.turnoId === turnoId && r.estado === 'activa').length;
  if (reservasActivas >= turno.capacidadMaxima) {
    res.status(409).json({ error: 'No hay cupo disponible' });
    return;
  }
  next();
};