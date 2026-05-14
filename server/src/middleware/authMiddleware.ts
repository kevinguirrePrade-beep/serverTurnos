import { Request, Response, NextFunction } from 'express';
import { readDB } from '../utils/fileDb';

export async function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Token no proporcionado' });
    return;
  }
  const token = authHeader.split(' ')[1];
  // Token simple: comparar con credenciales (para demo, podríamos validar JWT)
  // Aquí asumimos que el token es el email:password en base64? Mejor usar un secreto fijo.
  // Implementación simple: si el token es "admin-token", pasa.
  if (token !== 'admin-token') {
    res.status(403).json({ error: 'Token inválido' });
    return;
  }
  next();
}